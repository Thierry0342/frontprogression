import React, { useRef, useState, useEffect, useMemo } from 'react';
import { HotTable } from '@handsontable/react';
import { registerAllModules } from 'handsontable/registry';
import 'handsontable/dist/handsontable.full.css';

registerAllModules();

export default function PlanningSkeleton() {
  // En-têtes
  const header1 = [
    'DATES','PON','04H00','05H30','07H00','08H30','10H30','10H45',
    '12H45','14H00','16H00','16H15','18H15','19H15'
  ];
  const header2 = [
    '','', // DATES / PON
    '05H30','07H00','08H30','10H30','10H45','12H45',
    '14H00','16H00','16H15','18H15','19H15','20H30'
  ];

  // Charge matières + chapitres
  const [matieres, setMatieres] = useState([]);
  const [chapMap, setChapMap] = useState({});
  useEffect(() => {
    Promise.all([
      fetch('http://localhost:3000/api/matieres').then(r=>r.json()),
      fetch('http://localhost:3000/api/chapitres').then(r=>r.json()),
    ]).then(([mats, chaps]) => {
      setMatieres(mats.map(m=>m.abreviation));
      // { 'DPG': ['DPG1', 'DPG2' ...], ... }
      const mIdToAbbr = Object.fromEntries(mats.map(m=>[m.id, m.abreviation]));
      const map = {};
      chaps.forEach(c => {
        const abbr = mIdToAbbr[c.matiereId];
        if (!abbr) return;
        if (!map[abbr]) map[abbr] = [];
        map[abbr].push(`${abbr}${c.chapitre}`);
      });
      setChapMap(map);
    });
  }, []);

  // Semaine courante
  const [weekStart, setWeekStart] = useState(null);
  useEffect(() => {
    const t = new Date(), delta = (t.getDay()+6)%7;
    const m = new Date(t); m.setDate(t.getDate()-delta);
    setWeekStart(m);
  }, []);
  const days = ['LUNDI','MARDI','MERCREDI','JEUDI','VENDREDI','SAMEDI'];

  // 6×3 lignes
  const data = useMemo(() => {
    if (!weekStart) return [];
    const rows = [];
    for (let d=0; d<6; d++){
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate()+d);
      const ds = day.toLocaleDateString('fr-FR',{
        day:'2-digit',month:'long',year:'numeric'
      });
      for (let sub=1; sub<=3; sub++){
        const r = Array(header1.length).fill('');
        if(sub===1) r[0] = `${days[d]}\n${ds}`;
        r[1] = sub;
        rows.push(r);
      }
    }
    return rows;
  }, [weekStart]);

  // Fusion Dates
  const mergeCells = useMemo(()=>
    Array.from({length:6}).map((_,i)=>({
      row: i*3, col: 0, rowspan: 3, colspan: 1
    }))
  ,[]);

  const hotRef = useRef(null);

  // Double-ligne d'en-tête
  function afterGetColHeader(col, TH){
    if(!TH) return;
    TH.innerHTML='';
    const d1=document.createElement('div');
    d1.innerText = header1[col]||'';
    d1.style.fontWeight='bold';
    const d2=document.createElement('div');
    d2.innerText = header2[col]||'';
    d2.style.fontSize='0.8em';
    d2.style.color='#666';
    TH.appendChild(d1);
    if(header2[col]) TH.appendChild(d2);
  }

  // Colonnes : dropdown dynamique
  const columns = header1.map((_,col)=>{
    if(col>=2){
      return {
        type: 'dropdown',
        source: matieres,
        renderer: (hot, td, row, col, prop, value) => {
          td.style.whiteSpace = 'pre-wrap';
          td.style.textAlign   = 'center';
          td.style.verticalAlign = 'middle';
          td.innerText = value;
        },
        strict: true,
        allowInvalid: false,
      };
    }
    return { readOnly: true };
  });

  // Changement dynamique
  function afterChange(changes, source) {
    if (!changes || source !== 'edit') return;
    const hot = hotRef.current.hotInstance;
    changes.forEach(([row, col, oldVal, newVal]) => {
      if (col >= 2 && matieres.includes(newVal)) {
        hot.setCellMeta(row, col, 'source', chapMap[newVal] || []);
        hot.setCellMeta(row, col, 'type', 'dropdown');
        hot.setDataAtCell(row, col, '', 'programmatic');
        hot.render();
        setTimeout(() => {
          hot.selectCell(row, col);
          hot.getActiveEditor().beginEditing();
        }, 0);
      }
    });
  }

  return (
    <HotTable
      ref={hotRef}
      data={data}
      colHeaders={header1}
      rowHeaders={false}
      columns={columns}
      mergeCells={mergeCells}
      afterGetColHeader={afterGetColHeader}
      afterChange={afterChange}
      contextMenu={true}
      manualRowResize
      manualColumnResize
      width="100%"
      colWidths={100}
      rowHeights={30}
      licenseKey="non-commercial-and-evaluation"
    />
  );
}

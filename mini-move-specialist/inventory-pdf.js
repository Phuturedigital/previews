window.downloadInventory = function (summary) {
  const doc = new window.jspdf.jsPDF({unit:'pt',format:'a4',compress:true});
  const red='#b91720', ink='#202024', grey='#51545b';
  const font=(size,bold,color)=>doc.setFont('helvetica',bold?'bold':'normal').setFontSize(size).setTextColor(color);
  let y;
  function page(){
    doc.addImage('data:image/png;base64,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','PNG',38,24,145,37);
    font(18,true,ink).text('Moving inventory',557,43,{align:'right'});
    font(10,false,grey).text('Quote request',557,58,{align:'right'});
    doc.setDrawColor('#f5a511').setLineWidth(2).line(38,74,557,74);
    doc.setDrawColor('#dddddd').setLineWidth(1).line(38,795,557,795);
    font(9,false,grey).text('064 477 0647     |     lisa@minimovespecialist.co.za',38,814);
    doc.text('Page '+doc.getNumberOfPages(),557,814,{align:'right'});
    y=89;
  }
  function fit(height){if(y+height>786){doc.addPage();page()}}
  function heading(title){
    fit(49);
    doc.setFillColor('#fff2e7').roundedRect(38,y,519,21,4,4,'F');
    font(10,true,red).text(title,46,y+14);
    y+=26;
  }
  function row(value,label='',bold=false,indent=false){
    const x=label?192:indent?58:46;
    font(10,bold,ink);
    const lines=doc.splitTextToSize(value,548-x);
    lines.forEach((line,i)=>{
      fit(14);
      if(label&&!i)font(10,true,grey).text(label,46,y+10);
      font(10,bold,ink).text(line,x,y+10);
      y+=14;
    });
  }
  page();
  heading('CUSTOMER DETAILS');
  let inventory=false;
  for(const line of summary.split('\n').slice(1)){
    if(!line.trim()){y+=5;continue}
    if(['MOVING FROM','MOVING TO','INVENTORY'].includes(line)){
      heading(line);
      inventory=line==='INVENTORY';
    }else if(line.startsWith('  '))row(line.trim(),'',false,true);
    else if(line.includes(': ')&&line.indexOf(': ')<24){
      const i=line.indexOf(': ');
      row(line.slice(i+2),line.slice(0,i));
    }else if(inventory&&/Inventory$|^Other items$/i.test(line)){fit(28);row(line,'',true)}
    else row(line);
  }
  doc.save('mini-move-inventory.pdf');
};

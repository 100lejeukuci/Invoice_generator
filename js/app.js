// State
let services = [
  { desc: 'Sample service – Week 1', qty: '', unit: '500', total: '' },
  { desc: 'Sample service – Week 2', qty: '', unit: '500', total: '' },
  { desc: 'Consulting', qty: '', unit: '100', total: '' },
  { desc: 'Extra service', qty: '', unit: '50', total: '' },
];

// Render service editor rows
function renderServiceRows() {
  const container = document.getElementById('services-container');
  container.innerHTML = '';
  services.forEach((svc, i) => {
    const row = document.createElement('div');
    row.className = 'service-row';
    row.innerHTML = `
      <input type="text" placeholder="Description" value="${svc.desc}"
        oninput="services[${i}].desc=this.value; renderPreview()">
      <input type="text" placeholder="1" value="${svc.qty}"
        oninput="services[${i}].qty=this.value; calcRow(${i}); renderPreview()">
      <input type="text" placeholder="0.00" value="${svc.unit}"
        oninput="services[${i}].unit=this.value; calcRow(${i}); renderPreview()">
      <div class="total-display" id="row-total-${i}">${formatTotal(i)}</div>
      <button class="btn-remove" onclick="removeService(${i})" title="Remove">×</button>
    `;
    container.appendChild(row);
  });
}

function calcRow(i) {
  const qty = parseFloat(services[i].qty);
  const unit = parseFloat(services[i].unit);
  if (!isNaN(qty) && !isNaN(unit)) {
    services[i].total = (qty * unit).toFixed(2);
  } else if (!isNaN(unit) && services[i].qty === '') {
    services[i].total = unit.toFixed(2);
  } else {
    services[i].total = '';
  }
  const el = document.getElementById(`row-total-${i}`);
  if (el) el.textContent = services[i].total ? `$${services[i].total}` : '—';
}

function formatTotal(i) {
  calcRow(i);
  return services[i].total ? `$${services[i].total}` : '—';
}

function addService() {
  services.push({ desc: '', qty: '', unit: '', total: '' });
  renderServiceRows();
  renderPreview();
}

function removeService(i) {
  if (services.length === 1) return;
  services.splice(i, 1);
  renderServiceRows();
  renderPreview();
}

// Helpers
function val(id) { return (document.getElementById(id)?.value || '').trim(); }

function fmtDate(d) {
  if (!d) return '';
  const [y, m, day] = d.split('-');
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  return `${months[parseInt(m)-1]} ${parseInt(day)}, ${y}`;
}

function setText(id, txt) {
  const el = document.getElementById(id);
  if (el) el.textContent = txt;
}

// Render preview
function renderPreview() {
  // From
  const fromName = val('from-name');
  const fromAddr = [val('from-addr1'), val('from-city'), val('from-state'), val('from-zip')].filter(Boolean).join(', ');
  setText('p-from-name', fromName);
  setText('p-from-addr', fromAddr);

  // To
  const toName = val('to-name');
  const toAddr = [val('to-addr1'), val('to-city'), val('to-state'), val('to-zip')].filter(Boolean).join(', ');
  setText('p-to-name', toName);
  setText('p-to-addr', toAddr);

  // Meta
  setText('p-inv-number', val('inv-number'));
  setText('p-inv-date', fmtDate(val('inv-date')));
  setText('p-inv-period', val('inv-period'));

  // Footer
  setText('p-footer-name', fromName);
  setText('p-footer-num', val('inv-number'));
  setText('p-footer-date', fmtDate(val('inv-date')));

  // Table
  const tbody = document.getElementById('inv-table-body');
  tbody.innerHTML = '';
  let subtotal = 0;

  services.forEach(svc => {
    if (!svc.desc && !svc.unit) return;
    const rowTotal = parseFloat(svc.total) || (parseFloat(svc.unit) || 0);
    subtotal += rowTotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${svc.desc || '—'}</td>
      <td>${svc.qty || ''}</td>
      <td>$${parseFloat(svc.unit || 0).toFixed(2)}</td>
      <td>$${rowTotal.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });

  setText('p-subtotal', `$${subtotal.toFixed(2)}`);
  setText('p-total', `$${subtotal.toFixed(2)}`);
}

// Bind all inputs to live preview
['from-name','from-addr1','from-city','from-state','from-zip',
 'to-name','to-addr1','to-city','to-state','to-zip',
 'inv-number','inv-date','inv-period'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', renderPreview);
});

// Export PDF
async function exportPDF() {
  const btn = document.querySelector('.btn-export');
  btn.textContent = 'Generating...';
  btn.disabled = true;

  try {
    const el = document.getElementById('invoice-doc');
    const canvas = await html2canvas(el, {
      scale: 2.5,
      useCORS: true,
      backgroundColor: '#fff',
      logging: false,
    });

    // JPEG to keep the pdf export as small as possible
    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const ratio = canvas.height / canvas.width;
    const imgH = pageW * ratio;

    if (imgH <= pageH) {
      pdf.addImage(imgData, 'JPEG', 0, 0, pageW, imgH);
    } else {
      // Multi-page if invoice is long
      let y = 0;
      let remaining = imgH;
      let page = 0;
      while (remaining > 0) {
        if (page > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, -page * pageH, pageW, imgH);
        remaining -= pageH;
        page++;
      }
    }

    const invNum = val('inv-number').replace('#','') || 'invoice';
    const clientName = val('to-name').replace(/\s+/g, '_') || 'client';
    pdf.save(`Invoice_${invNum}_${clientName}.pdf`);
  } catch(e) {
    alert('PDF generation failed. Please try again.');
    console.error(e);
  }

  btn.textContent = '⬇ Export as PDF';
  btn.disabled = false;
}

// Init
services.forEach((_, i) => calcRow(i));
renderServiceRows();
renderPreview();

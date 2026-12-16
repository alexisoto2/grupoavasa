let sufijoSello = "K7M4P9";
const qrContainer = document.getElementById("qrcode");
const STORAGE_KEY = "avasa_historial_docs";

// Fecha inicial (hoy)
document.getElementById("in-fecha").value = new Date().toISOString().split("T")[0];

function generarCodigoAleatorio() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let res = "";
  for (let i = 0; i < 6; i++) {
    res += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return res;
}

function generarNuevoSello() {
  sufijoSello = generarCodigoAleatorio();
  actualizarVista();
}

function formatearFechaAVASA(lugar, isoDate) {
  if (!isoDate) {
    return `${lugar}, a ____ de ______________ de 20____`;
  }
  const [y, m, d] = isoDate.split("-");
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  return `${lugar}, a ${parseInt(d)} de ${meses[parseInt(m) - 1]} de ${y}`;
}

function cargarPlantilla() {
  const tipo = document.getElementById("in-plantilla").value;

  if (tipo === "COM") {
    document.getElementById("in-clave").value = "COM";
    document.getElementById("in-area").value = "DIRECCIÓN GENERAL";
    document.getElementById("out-titulo-doc").textContent = "COMUNICADO CORPORATIVO";
    document.getElementById("in-destinatario").value =
      "A nuestros clientes, colaboradores, socios comerciales y público en general:";
    document.getElementById("out-intro").innerHTML =
      "<strong>GRUPO AVASA</strong> informa a través del presente comunicado lo siguiente:";
    document.getElementById("out-intro").style.display = "block";
    document.getElementById("out-cierre").innerHTML =
      "Agradecemos su atención y reiteramos nuestro compromiso con la comunicación clara, la responsabilidad institucional y el desarrollo de nuestras actividades.<br><br>Para cualquier información adicional, ponemos a su disposición nuestros canales institucionales.";
  } else if (tipo === "GOB") {
    document.getElementById("in-clave").value = "GOB";
    document.getElementById("in-area").value = "ASUNTOS GUBERNAMENTALES";
    document.getElementById("out-titulo-doc").textContent = "OFICIO DE ASUNTOS GUBERNAMENTALES";
    document.getElementById("in-destinatario").value =
      "C. TITULAR DE LA DEPENDENCIA / AUTORIDAD CORRESPONDIENTE\nP R E S E N T E.";
    document.getElementById("out-intro").style.display = "none";
    document.getElementById("in-fecha").value = "";
    document.getElementById("in-asunto").value =
      "SOLICITUD DE GESTIÓN Y VINCULACIÓN INSTITUCIONAL";
    document.getElementById("in-cuerpo").value =
      "Por medio de la presente, en representación de GRUPO AVASA, me permito dirigirme respetuosamente a esa honorable dependencia con el propósito de presentar formalmente nuestra solicitud de atención y seguimiento institucional respecto al asunto citado al rubro.\n\nReiteramos nuestra total disposición para coadyuvar en el marco normativo aplicable y proporcionar la documentación adicional que se estime pertinente.";
    document.getElementById("out-cierre").innerHTML =
      "Sin otro particular por el momento, agradezco de antemano las atenciones brindadas a la presente y le envío un cordial saludo institucional.";
  } else if (tipo === "OFI") {
    document.getElementById("in-clave").value = "ADM";
    document.getElementById("in-area").value = "COORDINACIÓN ADMINISTRATIVA";
    document.getElementById("out-titulo-doc").textContent = "OFICIO ADMINISTRATIVO";
    document.getElementById("in-destinatario").value = "A QUIEN CORRESPONDA\nP R E S E N T E.";
    document.getElementById("out-intro").style.display = "none";
    document.getElementById("out-cierre").innerHTML =
      "Para cualquier aclaración o seguimiento administrativo, quedamos a sus órdenes a través de nuestros canales oficiales.";
  } else if (tipo === "CON") {
    document.getElementById("in-clave").value = "CRT";
    document.getElementById("in-area").value = "DIRECCIÓN GENERAL";
    document.getElementById("out-titulo-doc").textContent = "CONSTANCIA INSTITUCIONAL";
    document.getElementById("in-destinatario").value = "A QUIEN CORRESPONDA\nP R E S E N T E.";
    document.getElementById("out-intro").innerHTML =
      "Por medio de la presente, <strong>GRUPO AVASA</strong> hace constar lo siguiente:";
    document.getElementById("out-intro").style.display = "block";
    document.getElementById("out-cierre").innerHTML =
      "Se extiende la presente constancia para los fines legales y administrativos que al interesado convengan.";
  }

  generarNuevoSello();
}

function actualizarVista() {
  const clave = (document.getElementById("in-clave").value || "COM").toUpperCase();
  const num = document.getElementById("in-num").value || "001";
  const area = (document.getElementById("in-area").value || "DIRECCIÓN GENERAL").toUpperCase();
  const lugar = document.getElementById("in-lugar").value;
  const fechaIso = document.getElementById("in-fecha").value;
  const anio = fechaIso ? fechaIso.split("-")[0] : "2026";
  const anioCorto = anio.slice(-2);

  const folioCompleto = `AVASA/${clave}/${num}/${anio}`;
  const selloCompleto = `AV-${clave}-${anioCorto}-${sufijoSello}`;

  const asunto = document.getElementById("in-asunto").value;
  const dest = document.getElementById("in-destinatario").value;
  const cuerpo = document.getElementById("in-cuerpo").value;
  const firmante = document.getElementById("in-firmante").value;
  const cargo = document.getElementById("in-cargo").value;
  const estatus = document.getElementById("in-estatus").value;

  document.getElementById("out-area-top").textContent = area;
  document.getElementById("out-area-bottom").textContent = area;
  document.getElementById("out-lugar-fecha").textContent = formatearFechaAVASA(lugar, fechaIso);
  document.getElementById("out-folio").textContent = folioCompleto;
  document.getElementById("out-asunto").textContent = asunto;
  document.getElementById("out-destinatario").innerText = dest;
  document.getElementById("out-cuerpo").innerText = cuerpo;
  document.getElementById("out-firmante").textContent = firmante;
  document.getElementById("out-cargo").textContent = cargo;
  document.getElementById("out-sello").textContent = selloCompleto;
  document.getElementById("out-estatus").textContent = estatus;

  // Código QR dinámico
  qrContainer.innerHTML = "";
  const qrTexto = `GRUPO AVASA | FOLIO: ${folioCompleto} | SELLO: ${selloCompleto} | ÁREA: ${area} | FIRMA: ${firmante}`;
  new QRCode(qrContainer, {
    text: qrTexto,
    width: 74,
    height: 74,
    colorDark: "#0b132b",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
}

function guardarEnHistorial() {
  const registro = {
    folio: document.getElementById("out-folio").textContent,
    sello: document.getElementById("out-sello").textContent,
    clave: document.getElementById("in-clave").value,
    num: document.getElementById("in-num").value,
    area: document.getElementById("in-area").value,
    lugar: document.getElementById("in-lugar").value,
    fecha: document.getElementById("in-fecha").value,
    asunto: document.getElementById("in-asunto").value,
    destinatario: document.getElementById("in-destinatario").value,
    cuerpo: document.getElementById("in-cuerpo").value,
    firmante: document.getElementById("in-firmante").value,
    cargo: document.getElementById("in-cargo").value,
    estatus: document.getElementById("in-estatus").value,
    sufijo: sufijoSello
  };

  const historial = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  historial.unshift(registro);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(historial.slice(0, 20)));
  renderizarHistorial();
}

function renderizarHistorial() {
  const lista = document.getElementById("lista-historial");
  const historial = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  lista.innerHTML = "";

  if (historial.length === 0) {
    lista.innerHTML = "<li style='cursor:default;color:#94a3b8;'>Sin documentos guardados aún</li>";
    return;
  }

  historial.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<span><strong>${item.folio}</strong> · ${item.asunto.substring(0, 24)}...</span><span>${item.sello}</span>`;
    li.onclick = () => {
      document.getElementById("in-clave").value = item.clave;
      document.getElementById("in-num").value = item.num;
      document.getElementById("in-area").value = item.area;
      document.getElementById("in-lugar").value = item.lugar;
      document.getElementById("in-fecha").value = item.fecha;
      document.getElementById("in-asunto").value = item.asunto;
      document.getElementById("in-destinatario").value = item.destinatario;
      document.getElementById("in-cuerpo").value = item.cuerpo;
      document.getElementById("in-firmante").value = item.firmante;
      document.getElementById("in-cargo").value = item.cargo;
      document.getElementById("in-estatus").value = item.estatus;
      sufijoSello = item.sufijo;
      actualizarVista();
    };
    lista.appendChild(li);
  });
}

function limpiarHistorial() {
  localStorage.removeItem(STORAGE_KEY);
  renderizarHistorial();
}

function descargarPDF() {
  guardarEnHistorial();
  const elemento = document.getElementById("documento-pdf");
  const folioLimpio = document.getElementById("out-folio").textContent.replace(/\//g, "_");
  const opt = {
    margin: 0,
    filename: `${folioLimpio}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "mm", format: "letter", orientation: "portrait" }
  };
  html2pdf().set(opt).from(elemento).save();
}

actualizarVista();
renderizarHistorial();

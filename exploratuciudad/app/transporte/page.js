export default function Transporte() {
return (
<section className="page">
<h2>Transporte en Bogotá</h2>
<p>Opciones principales para moverte por la ciudad:</p>


<ul className="info-list">
<li>🚌 <strong>TransMilenio:</strong> Sistema de buses troncales que cubre gran parte de la ciudad.</li>
<li>🚍 <strong>SITP:</strong> Rutas zonales para acceso a barrios y sectores específicos.</li>
<li>🚇 <strong>Metro (en construcción):</strong> Primera línea en desarrollo para mejorar la movilidad.</li>
<li>🚕 <strong>Taxis y apps:</strong> Disponibles en la mayor parte de la ciudad.</li>
<li>🚴 <strong>Ciclorutas:</strong> Más de 600 km de red para bicicletas.</li>
</ul>


<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.798308311367!2d-74.068!3d4.60971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99a60f5e2bf1%3A0x9dfad45befb28bb0!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sco!4v1732551250000!5m2!1ses!2sco"
  width="auto"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
</section>
);
}

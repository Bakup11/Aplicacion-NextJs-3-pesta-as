export default function Lugares() {
    return (
        <section className="page">
            <p>Algunos sitios emblemáticos que no puedes dejar de visitar:</p>


            <div className="card-list">
                <div className="card">
                    <h3>Monserrate</h3>
                    <img src="https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyvrHTBpDXpWxYfZnH6rjtfBJbYc6ffMlnpOJC-PUDpuB1CLaJ_oaxahgRxnx1tztakOQZa6NReFA61vtXsyMuvSAmSDLzUYJY7RqEwKz_klcU0sJPmDcnGjQudcsaziX7ylo_I=w675-h390-n-k-no" alt="Monserrate" />
                    <p>
                        Mirador icónico ubicado a más de 3.000 msnm, con una vista completa de
                        la ciudad.
                    </p>
                </div>


                <div className="card">
                    <h3>Museo del Oro</h3>
                    <img src="https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzm_Qx8ZcAucG0UUrF3-tkX9wTsX42eV6QSDeLPlcxWSjCIqf84kXr_5czMXdkZDSR9dypkyjs4sJTSMieDF1TVGXyWCWus1zvFbp3BJhAHlJLuJF9iSAMGM8YxBZQny_XBohE=w675-h390-n-k-no" alt="Museo del Oro" />
                    <p>
                        Uno de los museos más importantes del país, con piezas prehispánicas
                        de gran valor histórico.
                    </p>
                </div>


                <div className="card">
                    <h3>La Candelaria</h3>
                    <img src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRdJq4pdzzDmO1AYXgaK0CwqkcAWmolmS_ShUIy4S4w-NeeSYZpluXrLt6zHoDbPKqTxj5B-z1cWYcNXODex80K4h4&s=19" alt="La Candelaria" />
                    <p>
                        Centro histórico con arquitectura colonial, murales artísticos y sitios
                        culturales.
                    </p>
                </div>
            </div>


            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7955.81768379957!2d-74.0768!3d4.5981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99a60f5e2bf1%3A0x9dfad45befb28bb0!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sco!4v1732592000000!5m2!1ses!2sco"
                width="auto"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </section >
    );
}
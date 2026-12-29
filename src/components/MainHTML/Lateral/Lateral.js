import './Lateral.css'

export default function Lateral({clase, children}){
    return(
        <section className={clase}>
            {children}
        </section>
    );
}
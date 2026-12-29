export default function Area({clase, children}){

    return(
        <>
            <section className={clase}>
                {children}
            </section>
        </>  
    )
}
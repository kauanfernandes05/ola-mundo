import styles from './Menu.module.css'

export default function Menu(){
    return (
        <header>
            <nav className={styles.navegacao}>
                <a className={styles.link} href="/">
                    Inicío
                </a>
                <a className={styles.link} href="/sobremim">
                    Sobre Mim
                </a>   
            </nav>
        </header>
    )
}
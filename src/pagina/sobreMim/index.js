import styles from "./SobreMim.module.css"
import PostModelo from "componentes/PostModelo";
import fotoCapa from "assets/sobre_mim_capa.png"
import fotoSobreMim from "assets/sobre_mim_foto.png"

export default function SobreMim() {
  return (
    <PostModelo
      fotoCapa={fotoCapa}
      titulo="Sobre mim"
    >
      <h3 className={styles.subtitulo}>
        Olá, eu sou o Kauan fernandes!
      </h3>

      <img
        src={fotoSobreMim}
        alt="Foto Kauan fernandes sobre mim"
        className={styles.fotoSobreMim}
      />


      <p className={styles.paragrafo}>
        Sou estudante de Engenharia de Software, estagiário de Desenvolvimento e apaixonado por tecnologia. Sou natural de Andradas, Minas Gerais, e fico muito feliz em ter você por aqui!
      </p>

      <p className={styles.paragrafo}>
        Minha trajetória na tecnologia ganhou força quando ingressei no curso de Engenharia de Software no Centro Universitário das Faculdades Associadas de Ensino (UNIFAE). Durante a graduação, tive meus primeiros contatos com lógica de programação, algoritmos, programação orientada a objetos, bancos de dados e desenvolvimento de aplicações. Desde então, venho buscando aprofundar meus conhecimentos e transformar aquilo que aprendo em soluções práticas.
      </p>

      <p className={styles.paragrafo}>
        Minha primeira grande experiência profissional na área aconteceu na Kohler, onde atuei como estagiário no setor de projetos industriais. Durante aproximadamente um ano, tive a oportunidade de trabalhar com análise de dados, automação de processos, desenvolvimento de dashboards e gerenciamento de informações. Nesse período, adquiri experiência com ferramentas como Power BI, Power Query, Excel, SAP e Power Automate.
      </p>

      <p className={styles.paragrafo}>
        Essa experiência me mostrou como a tecnologia pode transformar processos, facilitar a tomada de decisões e solucionar problemas reais dentro de uma empresa. Foi também nesse período que desenvolvi um grande interesse pelas áreas de dados, Business Intelligence e automação.
      </p>

      <p className={styles.paragrafo}>
        Em outubro de 2026, iniciei um novo capítulo da minha trajetória profissional, ingressando na Bergamin e Cia como estagiário de Desenvolvimento. Atualmente, trabalho com desenvolvimento de aplicações utilizando C#, .NET, React, APIs REST e bancos de dados relacionais. Essa oportunidade tem me proporcionado novos desafios e permitido colocar em prática muitos dos conhecimentos adquiridos durante a faculdade e meus estudos complementares.
      </p>

      <p className={styles.paragrafo}>
        Além das minhas atividades profissionais e acadêmicas, dedico parte do meu tempo ao desenvolvimento de projetos pessoais e à realização de cursos. Acredito que a melhor maneira de consolidar um conhecimento é colocá-lo em prática, enfrentando desafios, cometendo erros e aprendendo com eles.
      </p>

      <p className={styles.paragrafo}>
        Tenho interesse tanto pelo desenvolvimento de software quanto pela área de dados, e um dos meus objetivos profissionais é unir esses dois universos para construir soluções que sejam eficientes, inteligentes e capazes de gerar valor para as pessoas e para os negócios.
      </p>

      <p className={styles.paragrafo}>
        Criei este espaço com o objetivo de compartilhar um pouco da minha trajetória, dos meus projetos, das minhas experiências e dos conhecimentos que venho adquirindo ao longo dessa jornada.
      </p>

      <p className={styles.paragrafo}>
        Ainda estou no início da minha carreira e sei que tenho muito a aprender. Acredito que a curiosidade, a dedicação e a vontade de evoluir são fundamentais para me tornar um profissional cada vez melhor.
      </p>

      <p className={styles.paragrafo}>
        Espero que você goste dos conteúdos que compartilho por aqui e que, de alguma forma, possamos aprender e evoluir juntos!
      </p>

    </PostModelo>
  )
}
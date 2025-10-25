import './style.css'

const Programacao = () => {
    return (
        <section className="programacao">
            <div className="programacao-content">
                <h1>Programacao do Evento</h1>
                <div className="agenda">
                    <div className="agenda-item">
                        <h3>09:00 - Abertura</h3>
                        <p>Início do Metaday 2025</p>
                    </div>
                    <div className="agenda-item">
                        <h3>Marketing </h3>
                        <ul> 
                            <li> 1º Semestre (Manhã e Noite): Salas 209, 206 e 202 (2º andar) </li>
                            <li> 2º Semestre (Noite): Sala 210 (2º andar) </li>
                            <li> 3º Semestre (Manhã e Noite): Área do Ping Pong (2º andar) </li>
                            <li> 4º Semestre (Noite): Aquário do 2º andar. </li>
                            <li> 5º Semestre (Manhã e Noite): Sala 208 (2º andar) </li>
                            <li> 6º Semestre (Manhã e Noite): Área externa e Aquário do 3º andar. </li>
                        </ul>
                        <p>Descubra como a inteligencia artificial esta moldando o futuro para os radiantes</p>
                    </div>
                    <div className="agenda-item">
                        <h3>Gestão de Negócios e Inovação (GNI)</h3>
                        {/* <p> </p> */}
                        <ul> 
                            <li> 1º Semestre (Noite): Sala Multiuso (Térreo) </li>
                            <li> 2º Semestre (Noite): Sala 205 (2º andar) e Hall do 3º andar (Projetos Especiais) </li>
                            <li> 3º Semestre (Noite): Sala 207 (2º andar) e Sala 306 (3º andar) </li>
                            <li> 4º Semestre (Noite): Sala 204 (2º andar) e Sala 305 (3º andar) </li>
                            <li> 5º Semestre (Noite): Sala 304 (3º andar) </li>
                            <li> 6º Semestre (Noite): LAB Sebrae (3º andar) </li>
                        </ul>
                    </div>
                    <div className="agenda-item">
                        <h3>Ciência de Dados para Negócios (CDN) </h3>
                        <ul>
                            <li>1º Semestre:  Salas 303 (3º andar)</li>
                            <li>2º Semestre:  Salas 302 (3º andar)</li>
                            <li>Projeto Especial IA: Sala 307 (3º andar)</li>
                        </ul>
                    </div>
                    <div className="agenda-item">
                        <h3>Empreendedores </h3>
                        <p>Além das nossas turmas da Fatec, nós teremos alguns empreendedores do ramo da moda, no MetaDay! Eles são: </p>
                        <ul>
                            <li> Anainá: Moda sustentável </li>
                            <li> Athlo: Moda esportiva </li>
                            <li> Anelly: Laços e Acessórios </li>
                            <li> Dan's Brechó: Garimpos estilosos para um closet consciente </li>
                        </ul>
                    </div>
                    <div className="agenda-item">
                        <h3>Outros empreendedores </h3>
                        <p>Além dos empreendedores do ramo da moda, nós teremos outros empreendedores no MetaDay! Eles são: </p>
                        <ul>
                            <li> Kanttum: Tecnologia para Educação e Desenvolvimento de Equipes</li>
                            <li> WS2 Agência: Agência de Marketing</li>
                            <li> Lonny personalizados: Brindes & Papelaria </li>
                            <li> Personal cabides: Produtos gravados a laser </li>
                            <li> Dan's Brechó: Garimpos estilosos para um closet consciente </li>
                        </ul>
                    </div>
                    <div className="agenda-item">
                        <h3>16:00 - Encerramento </h3>
                        <p>Fim do Metaday 2025</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Programacao


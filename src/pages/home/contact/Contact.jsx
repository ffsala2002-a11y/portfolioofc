
import { useState } from "react";
import Reveal from '../components/Reveal'
import "./Contact.css";

function Contact() {
    const [nome, setNome] = useState("");
    const [mensagem, setMensagem] = useState("");

    const telefone = "5563999789035";

    function enviarMensagem(e) {
        e.preventDefault();

        if (!nome.trim() || !mensagem.trim()) {
            alert("Preencha todos os campos!");
            return;
        }

        const texto = `Olá! Meu nome é ${nome}.\n\n${mensagem}`;

        const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");

        setNome("");
        setMensagem("");
    }

    return (
        <Reveal>
            <section id="contato" className="contact">
                <h1 className="contact__title">
                    Contato
                </h1>

                <div className="contact-container">

                    <form onSubmit={enviarMensagem}>

                        <div className="form-group">
                            <label htmlFor="nome">Seu nome</label>

                            <input
                                type="text"
                                id="nome"
                                placeholder="Digite seu nome..."
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="mensagem">Sua mensagem</label>

                            <textarea
                                id="mensagem"
                                placeholder="Digite sua mensagem..."
                                value={mensagem}
                                onChange={(e) => setMensagem(e.target.value)}
                                rows="5"
                            />
                        </div>

                        <button type="submit">
                            Enviar mensagem
                            <span>→</span>
                        </button>

                    </form>

                    <span className="contact-footer">
                        Responderei assim que possível.
                    </span>

                </div>
            </section>
        </Reveal>
    );
}

export default Contact;

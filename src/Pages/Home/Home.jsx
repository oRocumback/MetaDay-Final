import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'
import avatarFechada from '../../assets/avatar_fechada.png'
import avatarAberta from '../../assets/avatar_aberta.png'

const Home = () => {
    const [chatOpen, setChatOpen] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [formFilled, setFormFilled] = useState(false)
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        role: 'visitante',
        interestArea: 'Apenas explorar',
        objective: 'apenas explorar'
    })
    const navigate = useNavigate()
    const chatBodyRef = useRef(null)

    useEffect(() => {
        const filled = localStorage.getItem('formFilled')
        if (filled === 'true') {
            setFormFilled(true)
        }
    }, [])

    const sendMessage = async (userMessage, isPreset = false) => {
        setMessages(prev => [...prev, { type: 'user', text: userMessage }])
        setMessage('')
        setLoading(true)

        try {
            const body = isPreset 
                ? {
                    preset_question: userMessage,
                    tts_enabled: false,
                    profile: {
                        name: 'Usuario',
                        role: 'visitante',
                        interestArea: 'Geral',
                        objective: 'conhecer o evento'
                    }
                }
                : {
                    message: userMessage,
                    tts_enabled: false,
                    profile: {
                        name: 'Usuario',
                        role: 'visitante',
                        interestArea: 'Geral',
                        objective: 'conhecer o evento'
                    }
                }

            const response = await fetch('http://localhost:5000/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body)
            })

            if (!response.ok) {
                throw new Error('Erro ao conectar com a API')
            }

            const data = await response.json()
            setMessages(prev => [...prev, { 
                type: 'assistant', 
                text: data.reply 
            }])
        } catch (error) {
            console.error('Erro:', error)
            setMessages(prev => [...prev, { 
                type: 'assistant', 
                text: 'Desculpe, ocorreu um erro ao processar sua mensagem. Verifique se a API esta rodando.' 
            }])
        } finally {
            setLoading(false)
        }
    }

    const handleSend = async () => {
        if (message.trim() && !loading) {
            await sendMessage(message.trim())
        }
    }

    const handlePresetClick = async (question) => {
        if (!loading) {
            await sendMessage(question, true)
        }
    }

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
        }
    }, [messages])

    const handleOpenChat = () => {
        if (!formFilled) {
            setShowForm(true)
        } else {
            setChatOpen(true)
        }
    }

    const handleFormSubmit = (e) => {
        e.preventDefault()
        localStorage.setItem('formFilled', 'true')
        setFormFilled(true)
        setShowForm(false)
        setChatOpen(true)
    }

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <section className="home">
            <div className="home-container">
                {!chatOpen && !showForm ? (
                    <div className="hero-content">
                        <p className="welcome-text">BEM VINDO AO MAIOR EVENTO DE EMPREENDEDORISMO E INOVAÇÃO DA FATEC SEBRAE</p>
                        <h1 className="hero-title">Explore o Metaday Fatec 2025 com sua assistente virtual</h1>
                        <p className="hero-description">
                            Converse com nossa IA para descobrir horarios, palestras e locais do evento.
                        </p>
                        <div className="hero-buttons">
                            <button className="btn-primary" onClick={handleOpenChat}>
                                Falar com a Assistente
                            </button>
                            <button className="btn-secondary" onClick={() => navigate('/sobre')}>
                                Sobre o MetaDay
                            </button>
                            <button className="btn-secondary" onClick={() => navigate('/programacao')}>
                                Ver Programacao
                            </button>
                            
                        </div>
                    </div>
                ) : showForm ? (
                    <div className="chat-widget form-widget">
                        <div className="chat-header">
                            <div className="chat-title">
                                <strong>Bem-vindo ao Metaday!</strong>
                                <p>Antes de conversar com a LIA, conte-nos um pouco sobre voce.</p>
                            </div>
                            <button className="btn-close" onClick={() => setShowForm(false)}>×</button>
                        </div>
                        <form onSubmit={handleFormSubmit} className="form-content">
                            <div className="form-group">
                                <label htmlFor="name">Qual e o seu nome?</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name"
                                    placeholder="Digite seu nome aqui" 
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="role">Voce e:</label>
                                <select 
                                    id="role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleFormChange}
                                >
                                    <option value="aluno">Aluno(a)</option>
                                    <option value="visitante">Visitante</option>
                                    <option value="professor">Professor(a)</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="interestArea">Qual sua area de maior interesse?</label>
                                <select 
                                    id="interestArea"
                                    name="interestArea"
                                    value={formData.interestArea}
                                    onChange={handleFormChange}
                                >
                                    <option value="Gestao de Negocios e Inovacao">Gestao de Negocios e Inovacao</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Ciencia de Dados">Ciencia de Dados</option>
                                    <option value="Tecnologia em Geral">Tecnologia em Geral</option>
                                    <option value="Apenas explorar">Apenas explorar</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="objective">Seu principal objetivo no evento e:</label>
                                <select 
                                    id="objective"
                                    name="objective"
                                    value={formData.objective}
                                    onChange={handleFormChange}
                                >
                                    <option value="conhecer os projetos">Conhecer os projetos dos alunos</option>
                                    <option value="assistir palestras">Assistir palestras / workshops</option>
                                    <option value="fazer networking">Fazer networking</option>
                                    <option value="conhecer a Fatec">Conhecer a Fatec</option>
                                    <option value="apenas explorar">Apenas explorar</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-submit">Iniciar Conversa</button>
                        </form>
                    </div>
                ) : (
                    <div className="chat-widget">
                        <div className="chat-header">
                            <div className="chat-title">
                                <strong>Assistente Virtual LIA</strong>
                                <p>Ola! Sou sua assistente virtual. Como posso te ajudar hoje?</p>
                            </div>
                            <button className="btn-close" onClick={() => setChatOpen(false)}>×</button>
                        </div>
                        <div className="chat-body" ref={chatBodyRef}>
                            {messages.length === 0 && (
                                <div className="message assistant">
                                    <p>Ola! Bem-vindo ao Metaday Fatec 2025. Como posso ajudar voce hoje?</p>
                                </div>
                            )}
                            {messages.map((msg, index) => (
                                <div key={index} className={`message ${msg.type}`}>
                                    <p>{msg.text}</p>
                                </div>
                            ))}
                            {loading && (
                                <div className="message assistant loading">
                                    <p>Digitando...</p>
                                </div>
                            )}
                        </div>
                        <div className="preset-questions">
                            <button onClick={() => handlePresetClick('Quais os projetos de GNI?')} disabled={loading}>
                                Quais os projetos de GNI?
                            </button>
                            <button onClick={() => handlePresetClick('Onde encontro os projetos de Marketing?')} disabled={loading}>
                                Onde encontro os projetos de Marketing?
                            </button>
                            <button onClick={() => handlePresetClick('O que é o projeto da LIA?')} disabled={loading}>
                                O que e o projeto da LIA?
                            </button>
                            <button onClick={() => handlePresetClick('Onde será a apresentação de Pitch e Impressora 3D?')} disabled={loading}>
                                Pitch e Impressora 3D
                            </button>
                            <button onClick={() => handlePresetClick('Tem algum projeto de consultoria?')} disabled={loading}>
                                Projeto de consultoria
                            </button>
                            <button onClick={() => handlePresetClick('Onde vai ser o podcast?')} disabled={loading}>
                                Onde vai ser o podcast?
                            </button>
                        </div>
                        <div className="chat-input">
                            <input 
                                type="text" 
                                placeholder="Digite sua mensagem..." 
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                disabled={loading}
                            />
                            <button onClick={handleSend} disabled={loading}>
                                {loading ? 'Enviando...' : 'Enviar'}
                            </button>
                        </div>
                    </div>
                )}

                <div className="avatar-container">
                    <img 
                        src={chatOpen || showForm ? avatarAberta : avatarFechada} 
                        alt="Avatar Assistente" 
                        className="avatar-image"
                    />
                </div>
            </div>
        </section>
    )
}

export default Home

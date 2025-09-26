import React, { useState, useEffect } from 'react';

function TituloDinamico() {
    const [texto, setTexto] = useState('');
    
    // useEffect com dependência no estado 'texto'
    // Atualiza o título da página sempre que o texto for alterado
    useEffect(() => {
        document.title = texto || 'Título Dinâmico';
    }, [texto]);
    
    const handleInputChange = (e) => {
        setTexto(e.target.value);
    };
    
    return (
        <div>
            <h2>Título Dinâmico</h2>
            <input 
                type="text" 
                value={texto}
                onChange={handleInputChange}
                placeholder="Digite algo para alterar o título da página"
            />
            <p>Texto digitado: {texto}</p>
        </div>
    );
}

export default TituloDinamico;
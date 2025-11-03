import React, { useState, useMemo, useRef } from 'react'

const FormInput = ({ onGridMapChange }) => {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState('');
    const input = useRef();

    const gridMap = useMemo(() => {
        const map = {};
        const size = 10;

        if (!inputValue.trim()) {
            setError('');
            return map;
        }

        try {
            let testFunc;
            if (inputValue.includes('if') || inputValue.includes('return') || inputValue.includes('for') || inputValue.includes('while')) {
                testFunc = new Function('x', 'y', 'z', inputValue);
            } else {
                testFunc = new Function('x', 'y', 'z', `return (${inputValue})`);
            }

            for (let x = 0; x < size; x++) {
                for (let y = 0; y < size; y++) {
                    for (let z = 0; z < size; z++) {
                        const result = testFunc(x, y, z);
                        if (result && typeof result === 'string') {
                            map[`${x}.${y}.${z}`] = result;
                        }
                    }
                }
            }
            setError('');
        } catch (err) {
            setError(err.message);
        }

        return map;
    }, [inputValue]);

    React.useEffect(() => {
        onGridMapChange(gridMap);
    }, [gridMap, onGridMapChange]);

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const inputLines = () => {
        if (!input.current) return 0;
        
        const textarea = input.current;
        const clone = document.createElement('div');
        const styles = window.getComputedStyle(textarea);
        
        clone.style.width = styles.width;
        clone.style.font = styles.font;
        clone.style.lineHeight = styles.lineHeight;
        clone.style.padding = styles.padding;
        clone.style.whiteSpace = 'pre-wrap';
        clone.style.wordWrap = 'break-word';
        clone.style.visibility = 'hidden';
        clone.style.position = 'absolute';
        
        clone.textContent = textarea.value;
        document.body.appendChild(clone);
        
        const lineHeight = parseInt(styles.lineHeight, 10) || 20;
        const lines = Math.round(clone.offsetHeight / lineHeight);
        
        document.body.removeChild(clone);
        return lines;
    };

    return (
        <div style={{
            width: '450px',
            padding: '20px',
            backgroundColor: '#1e1e1e',
            borderRight: '2px solid #333',
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            boxSizing: 'border-box'
        }}>
            <div style={{
                marginBottom: '15px',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 'bold'
            }}>
                Code Editor
            </div>

            <div style={{
                position: 'relative',
                flex: 1,
                backgroundColor: '#1e1e1e',
                border: '1px solid #333',
                borderRadius: '6px',
                overflow: 'hidden'
            }}>
                {/* Нумерация строк */}
                <div style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    width: '40px',
                    height: '100%',
                    backgroundColor: '#252526',
                    borderRight: '1px solid #333',
                    paddingTop: '24px',
                    paddingLeft: '12px',
                    fontSize: '12px',
                    color: '#858585',
                    fontFamily: 'monospace',
                    lineHeight: '18px',
                    boxSizing: 'border-box'
                }}>
                    {Array.from({ length: inputLines() + 1 }, (_, i) => (
                        <div key={i + 1}>{i + 1}</div>
                    ))}
                </div>

                <textarea
                    value={inputValue}
                    ref={input}
                    placeholder="// Enter your code here&#10;// Example: if (x == 2) return 'white'"
                    onChange={handleInputChange}
                    style={{
                        width: '100%',
                        minHeight: '100%',
                        padding: '24px 10px 10px 50px',
                        backgroundColor: '#1e1e1e',
                        color: '#d4d4d4',
                        border: 'none',
                        fontFamily: '"Fira Code", "Consolas", "Monaco", monospace',
                        fontSize: '13px',
                        lineHeight: '18px',
                        resize: 'none',
                        outline: 'none',
                        tabSize: '4',
                        whiteSpace: 'pre',
                        overflowWrap: 'normal',
                        overflowX: 'auto',
                        overflowY: 'auto'
                    }}
                    spellCheck={false}
                />
            </div>

            <div style={{
                marginTop: '15px',
                padding: '10px',
                backgroundColor: '#252526',
                borderRadius: '4px',
                fontSize: '12px',
                color: '#ccc',
                fontFamily: 'monospace'
            }}>
                <div>Cubes: {Object.keys(gridMap).length}</div>
                <div style={{ marginTop: '5px', fontSize: '11px', color: '#888' }}>
                    Variables: x, y, z (0-9)
                </div>
            </div>

            {error && (
                <div style={{
                    marginTop: '10px',
                    padding: '10px',
                    backgroundColor: '#2d1b1b',
                    border: '1px solid #f44747',
                    borderRadius: '4px',
                    fontSize: '12px',
                    color: '#f44747',
                    fontFamily: 'monospace',
                    maxHeight: '100px',
                    overflowY: 'auto'
                }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Error:</div>
                    <div style={{ fontSize: '11px', lineHeight: '1.4' }}>{error}</div>
                </div>
            )}
        </div>
    )
}

export default FormInput

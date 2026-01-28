import React, { useState } from 'react';

const Button = ({ onClick, children, variant = 'default', className = '' }) => {
  const baseStyles = 'w-full py-4 rounded-lg font-semibold text-lg transition-all duration-200 active:scale-95 hover:shadow-lg';
  
  const variants = {
    default: 'bg-slate-700 hover:bg-slate-600 text-white shadow-md',
    operator: 'bg-orange-500 hover:bg-orange-600 text-white shadow-md',
    equals: 'bg-green-500 hover:bg-green-600 text-white shadow-md col-span-2',
    function: 'bg-slate-600 hover:bg-slate-500 text-white shadow-md',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNumberClick = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (nextOp) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForNewValue(true);
    setOperation(nextOp);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return current !== 0 ? prev / current : 0;
      case '%':
        return prev % current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handlePercentage = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&display=swap');
        
        * {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>

      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Calculator</h1>
          <p className="text-slate-400">Belajar React dengan santai</p>
        </div>

        {/* Calculator Container */}
        <div className="bg-slate-800 rounded-2xl shadow-2xl p-6 border border-slate-700">
          {/* Display */}
          <div className="bg-slate-900 rounded-xl p-6 mb-6 border border-slate-700">
            <div className="text-right">
              <div className="text-slate-400 text-sm mb-2 h-6">
                {previousValue !== null && operation ? `${previousValue} ${operation}` : ''}
              </div>
              <div className="text-5xl font-bold text-white break-words">
                {display}
              </div>
            </div>
          </div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-4 gap-3">
            {/* Row 1: Functions */}
            <Button onClick={handleClear} variant="function">
              AC
            </Button>
            <Button onClick={handleBackspace} variant="function">
              ⌫
            </Button>
            <Button onClick={handlePercentage} variant="function">
              %
            </Button>
            <Button onClick={() => handleOperation('/')} variant="operator">
              ÷
            </Button>

            {/* Row 2: 7, 8, 9, * */}
            <Button onClick={() => handleNumberClick(7)}>7</Button>
            <Button onClick={() => handleNumberClick(8)}>8</Button>
            <Button onClick={() => handleNumberClick(9)}>9</Button>
            <Button onClick={() => handleOperation('*')} variant="operator">
              ×
            </Button>

            {/* Row 3: 4, 5, 6, - */}
            <Button onClick={() => handleNumberClick(4)}>4</Button>
            <Button onClick={() => handleNumberClick(5)}>5</Button>
            <Button onClick={() => handleNumberClick(6)}>6</Button>
            <Button onClick={() => handleOperation('-')} variant="operator">
              −
            </Button>

            {/* Row 4: 1, 2, 3, + */}
            <Button onClick={() => handleNumberClick(1)}>1</Button>
            <Button onClick={() => handleNumberClick(2)}>2</Button>
            <Button onClick={() => handleNumberClick(3)}>3</Button>
            <Button onClick={() => handleOperation('+')} variant="operator">
              +
            </Button>

            {/* Row 5: 0, . , = */}
            <Button onClick={() => handleNumberClick(0)} className="col-span-2">
              0
            </Button>
            <Button onClick={handleDecimal}>.</Button>
            <Button onClick={handleEquals} variant="equals" className="col-span-2">
              =
            </Button>

            {/* Row 6: +/- */}
            <Button onClick={handleToggleSign} variant="function" className="col-span-4">
              +/−
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-slate-500 text-sm">
          <p>Buat dengan React • Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
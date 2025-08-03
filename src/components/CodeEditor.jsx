import React, { useState } from 'react'

export default function CodeEditor({ onSubmit }) {
  const [code, setCode] = useState('// Write your code here...\n')
  const [output, setOutput] = useState('')

  function runCode() {
    setOutput(`运行结果:\n${code}`)
  }

  function submitCode() {
    if (onSubmit) {
      onSubmit(code)
    }
  }

  return (
    <div>
      <textarea
        className="w-full h-64 p-2 font-mono bg-gray-900 text-green-400 rounded"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck="false"
      />
      <div className="mt-2 flex space-x-2">
        <button
          onClick={runCode}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          运行代码
        </button>
        <button
          onClick={submitCode}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          提交代码
        </button>
      </div>
      <pre className="bg-black text-green-400 p-4 rounded mt-4 whitespace-pre-wrap">
        {output}
      </pre>
    </div>
  )
}

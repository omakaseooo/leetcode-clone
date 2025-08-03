import { useParams } from 'react-router-dom';
import { useState } from 'react';
import Editor from '@monaco-editor/react';

const problemsData = {
  1: {
    title: 'Two Sum',
    description: `给定一个整数数组 nums 和一个目标值 target，请你在该数组中找出和为目标值的那两个整数，并返回他们的数组下标。\n你可以假设每种输入只对应一个答案。但是，数组中同一个元素在答案里不能重复出现。\n你可以按任意顺序返回答案。`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: '因为 nums[0] + nums[1] == 9 ，返回 [0,1] 。',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
      },
    ],
  },
};

const languageOptions = [
  { label: 'JavaScript', value: 'javascript' },
  { label: 'Python', value: 'python' },
  { label: 'Java', value: 'java' },
];

export default function ProblemDetail() {
  const { id } = useParams();
  const problem = problemsData[id];

  const [selectedLang, setSelectedLang] = useState('javascript');
  const [code, setCode] = useState({
    javascript: `function twoSum(nums, target) {\n  // 请在这里实现你的代码\n}`,
    python: `def twoSum(nums, target):\n    # 请在这里实现你的代码\n    pass`,
    java: `public int[] twoSum(int[] nums, int target) {\n    // 请在这里实现你的代码\n}`,
  });
  const [output, setOutput] = useState('');

  // ✅ 容错处理：题目不存在时提示
  if (!problem) {
    return (
      <div className="p-6 text-center text-red-600 text-lg">
        ❌ 当前题目不存在，请检查 URL 或返回题目列表。
      </div>
    );
  }

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      {/* 左栏：题目描述 */}
      <div className="col-span-4 bg-white p-4 border rounded overflow-auto">
        <h2 className="text-xl font-bold mb-2">{problem.title}</h2>
        <pre className="text-sm whitespace-pre-wrap text-gray-700 mb-4">{problem.description}</pre>
        <h3 className="font-semibold">示例：</h3>
        {problem.examples.map((ex, idx) => (
          <div key={idx} className="text-sm mb-3">
            <div><strong>输入：</strong>{ex.input}</div>
            <div><strong>输出：</strong>{ex.output}</div>
            {ex.explanation && <div><strong>解释：</strong>{ex.explanation}</div>}
          </div>
        ))}
      </div>

      {/* 中栏：编辑器 */}
      <div className="col-span-5 bg-white border rounded overflow-hidden">
        <Editor
          height="100%"
          theme="vs-light"
          language={selectedLang}
          value={code[selectedLang]}
          onChange={(value) => {
            setCode((prev) => ({ ...prev, [selectedLang]: value }));
          }}
        />
      </div>

      {/* 右栏：控制台 */}
      <div className="col-span-3 bg-white p-4 border rounded flex flex-col justify-between">
        <div>
          <label className="block font-semibold mb-1">语言选择：</label>
          <select
            className="w-full border px-2 py-1 mb-4"
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
          >
            {languageOptions.map((lang) => (
              <option key={lang.value} value={lang.value}>{lang.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col space-y-2">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => {
              if (selectedLang !== 'javascript') {
                setOutput('❌ 暂不支持该语言运行');
                return;
              }

              try {
                const userCode = code.javascript;
                const wrappedCode = new Function('nums', 'target', `
                  ${userCode}
                  return twoSum(nums, target);
                `);
                const result = wrappedCode([2, 7, 11, 15], 9);
                setOutput(`✅ 输出: ${JSON.stringify(result)}`);
              } catch (err) {
                setOutput(`❌ 错误: ${err.message}`);
              }
            }}
          >
            运行代码（模拟）
          </button>
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">
            提交（未接入）
          </button>
        </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold mb-1">输出结果：</h3>
          <pre className="bg-gray-100 text-sm p-2 rounded whitespace-pre-wrap">
            {output || '👉 运行结果将在此处显示'}
          </pre>
        </div>
      </div>
    </div>
  );
}

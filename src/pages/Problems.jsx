console.log('📘 Problems 页加载成功');

import { Link } from 'react-router-dom';

const mockProblems = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', successRate: '91.2%' },
  { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', successRate: '63.8%' },
  { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', successRate: '62.3%' },
  { id: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', successRate: '39.4%' },
  { id: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', successRate: '57.1%' },
  { id: 6, title: 'ZigZag Conversion', difficulty: 'Medium', successRate: '55.2%' },
  { id: 7, title: 'Reverse Integer', difficulty: 'Easy', successRate: '76.4%' },
  { id: 8, title: 'String to Integer (atoi)', difficulty: 'Medium', successRate: '51.7%' },
  { id: 9, title: 'Palindrome Number', difficulty: 'Easy', successRate: '88.1%' },
  { id: 10, title: 'Regular Expression Matching', difficulty: 'Hard', successRate: '31.9%' },
];

const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'Easy':
      return 'text-green-600';
    case 'Medium':
      return 'text-yellow-600';
    case 'Hard':
      return 'text-red-600';
    default:
      return '';
  }
};

export default function Problems() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">题目列表</h1>
      <table className="w-full text-sm text-left border">
        <thead className="bg-gray-100 border-b text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-4 py-3 w-12">#</th>
            <th className="px-4 py-3">题目名称</th>
            <th className="px-4 py-3 w-24">难度</th>
            <th className="px-4 py-3 w-24">通过率</th>
          </tr>
        </thead>
        <tbody>
          {mockProblems.map((problem) => (
            <tr key={problem.id} className="hover:bg-gray-50 border-b">
              <td className="px-4 py-3">{problem.id}</td>
              <td className="px-4 py-3">
                <Link
                  to={`/problems/${problem.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {problem.title}
                </Link>
              </td>
              <td className={`px-4 py-3 font-medium ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </td>
              <td className="px-4 py-3">{problem.successRate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

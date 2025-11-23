import React, { useState } from 'react';
import { BookOpen, Database, Brain, Target, GraduationCap, Menu, X } from 'lucide-react';

const InterviewPrepPlatform = () => {
  const [activeTab, setActiveTab] = useState('dsa');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dsaQuestions = {
    "Array": [
      { title: "Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
      { title: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { title: "Contains Duplicate", difficulty: "Easy", link: "https://leetcode.com/problems/contains-duplicate/" },
      { title: "Product of Array Except Self", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { title: "Maximum Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
      { title: "Maximum Product Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-product-subarray/" },
      { title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { title: "Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { title: "3Sum", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" },
      { title: "Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" }
    ],
    "String": [
      { title: "Valid Anagram", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
      { title: "Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
      { title: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { title: "Longest Repeating Character Replacement", difficulty: "Medium", link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
      { title: "Group Anagrams", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" },
      { title: "Longest Palindromic Substring", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { title: "Palindromic Substrings", difficulty: "Medium", link: "https://leetcode.com/problems/palindromic-substrings/" },
      { title: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" }
    ],
    "Linked List": [
      { title: "Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { title: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { title: "Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { title: "Remove Nth Node From End of List", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { title: "Reorder List", difficulty: "Medium", link: "https://leetcode.com/problems/reorder-list/" },
      { title: "Merge K Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" }
    ],
    "Binary Tree": [
      { title: "Invert Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/invert-binary-tree/" },
      { title: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { title: "Same Tree", difficulty: "Easy", link: "https://leetcode.com/problems/same-tree/" },
      { title: "Subtree of Another Tree", difficulty: "Easy", link: "https://leetcode.com/problems/subtree-of-another-tree/" },
      { title: "Lowest Common Ancestor of BST", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
      { title: "Binary Tree Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { title: "Validate Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { title: "Kth Smallest Element in a BST", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { title: "Binary Tree Maximum Path Sum", difficulty: "Hard", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
      { title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }
    ],
    "Dynamic Programming": [
      { title: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
      { title: "House Robber", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber/" },
      { title: "House Robber II", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber-ii/" },
      { title: "Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { title: "Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/" },
      { title: "Word Break", difficulty: "Medium", link: "https://leetcode.com/problems/word-break/" },
      { title: "Unique Paths", difficulty: "Medium", link: "https://leetcode.com/problems/unique-paths/" },
      { title: "Jump Game", difficulty: "Medium", link: "https://leetcode.com/problems/jump-game/" },
      { title: "Decode Ways", difficulty: "Medium", link: "https://leetcode.com/problems/decode-ways/" }
    ],
    "Graph": [
      { title: "Number of Islands", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-islands/" },
      { title: "Clone Graph", difficulty: "Medium", link: "https://leetcode.com/problems/clone-graph/" },
      { title: "Pacific Atlantic Water Flow", difficulty: "Medium", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
      { title: "Course Schedule", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule/" },
      { title: "Graph Valid Tree", difficulty: "Medium", link: "https://leetcode.com/problems/graph-valid-tree/" },
      { title: "Word Ladder", difficulty: "Hard", link: "https://leetcode.com/problems/word-ladder/" }
    ],
    "Binary Search": [
      { title: "Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
      { title: "Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { title: "Search a 2D Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix/" },
      { title: "Koko Eating Bananas", difficulty: "Medium", link: "https://leetcode.com/problems/koko-eating-bananas/" }
    ],
    "Heap/Priority Queue": [
      { title: "Top K Frequent Elements", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { title: "Kth Largest Element in Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { title: "Find Median from Data Stream", difficulty: "Hard", link: "https://leetcode.com/problems/find-median-from-data-stream/" }
    ],
    "Backtracking": [
      { title: "Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
      { title: "Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" },
      { title: "Permutations", difficulty: "Medium", link: "https://leetcode.com/problems/permutations/" },
      { title: "Word Search", difficulty: "Medium", link: "https://leetcode.com/problems/word-search/" },
      { title: "N-Queens", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/" }
    ],
    "Stack": [
      { title: "Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
      { title: "Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
      { title: "Daily Temperatures", difficulty: "Medium", link: "https://leetcode.com/problems/daily-temperatures/" },
      { title: "Evaluate Reverse Polish Notation", difficulty: "Medium", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
      { title: "Largest Rectangle in Histogram", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" }
    ]
  };

  const sqlQuestions = {
    "Easy": [
      { title: "Revising the Select Query I", link: "https://www.hackerrank.com/challenges/revising-the-select-query/problem" },
      { title: "Revising the Select Query II", link: "https://www.hackerrank.com/challenges/revising-the-select-query-2/problem" },
      { title: "Select All", link: "https://www.hackerrank.com/challenges/select-all-sql/problem" },
      { title: "Select By ID", link: "https://www.hackerrank.com/challenges/select-by-id/problem" },
      { title: "Japanese Cities' Attributes", link: "https://www.hackerrank.com/challenges/japanese-cities-attributes/problem" },
      { title: "Japanese Cities' Names", link: "https://www.hackerrank.com/challenges/japanese-cities-name/problem" },
      { title: "Weather Observation Station 1", link: "https://www.hackerrank.com/challenges/weather-observation-station-1/problem" },
      { title: "Weather Observation Station 3", link: "https://www.hackerrank.com/challenges/weather-observation-station-3/problem" },
      { title: "Weather Observation Station 4", link: "https://www.hackerrank.com/challenges/weather-observation-station-4/problem" },
      { title: "Weather Observation Station 5", link: "https://www.hackerrank.com/challenges/weather-observation-station-5/problem" },
      { title: "Weather Observation Station 6", link: "https://www.hackerrank.com/challenges/weather-observation-station-6/problem" },
      { title: "Weather Observation Station 7", link: "https://www.hackerrank.com/challenges/weather-observation-station-7/problem" },
      { title: "Weather Observation Station 8", link: "https://www.hackerrank.com/challenges/weather-observation-station-8/problem" },
      { title: "Weather Observation Station 9", link: "https://www.hackerrank.com/challenges/weather-observation-station-9/problem" },
      { title: "Weather Observation Station 10", link: "https://www.hackerrank.com/challenges/weather-observation-station-10/problem" },
      { title: "Higher Than 75 Marks", link: "https://www.hackerrank.com/challenges/more-than-75-marks/problem" },
      { title: "Employee Names", link: "https://www.hackerrank.com/challenges/name-of-employees/problem" },
      { title: "Employee Salaries", link: "https://www.hackerrank.com/challenges/salary-of-employees/problem" }
    ],
    "Medium": [
      { title: "Weather Observation Station 18", link: "https://www.hackerrank.com/challenges/weather-observation-station-18/problem" },
      { title: "Weather Observation Station 19", link: "https://www.hackerrank.com/challenges/weather-observation-station-19/problem" },
      { title: "The PADS", link: "https://www.hackerrank.com/challenges/the-pads/problem" },
      { title: "Binary Tree Nodes", link: "https://www.hackerrank.com/challenges/binary-search-tree-1/problem" },
      { title: "New Companies", link: "https://www.hackerrank.com/challenges/the-company/problem" },
      { title: "Type of Triangle", link: "https://www.hackerrank.com/challenges/what-type-of-triangle/problem" },
      { title: "The Report", link: "https://www.hackerrank.com/challenges/the-report/problem" },
      { title: "Top Competitors", link: "https://www.hackerrank.com/challenges/full-score/problem" },
      { title: "Ollivander's Inventory", link: "https://www.hackerrank.com/challenges/harry-potter-and-wands/problem" },
      { title: "Challenges", link: "https://www.hackerrank.com/challenges/challenges/problem" },
      { title: "Contest Leaderboard", link: "https://www.hackerrank.com/challenges/contest-leaderboard/problem" },
      { title: "SQL Project Planning", link: "https://www.hackerrank.com/challenges/sql-projects/problem" },
      { title: "Placements", link: "https://www.hackerrank.com/challenges/placements/problem" },
      { title: "Symmetric Pairs", link: "https://www.hackerrank.com/challenges/symmetric-pairs/problem" },
      { title: "Average Population of Each Continent", link: "https://www.hackerrank.com/challenges/average-population-of-each-continent/problem" }
    ],
    "Hard": [
      { title: "15 Days of Learning SQL", link: "https://www.hackerrank.com/challenges/15-days-of-learning-sql/problem" },
      { title: "Draw The Triangle 1", link: "https://www.hackerrank.com/challenges/draw-the-triangle-1/problem" },
      { title: "Draw The Triangle 2", link: "https://www.hackerrank.com/challenges/draw-the-triangle-2/problem" },
      { title: "Print Prime Numbers", link: "https://www.hackerrank.com/challenges/print-prime-numbers/problem" },
      { title: "Interviews", link: "https://www.hackerrank.com/challenges/interviews/problem" },
      { title: "Occupations", link: "https://www.hackerrank.com/challenges/occupations/problem" },
      { title: "Weather Observation Station 20", link: "https://www.hackerrank.com/challenges/weather-observation-station-20/problem" }
    ]
  };

  const theoryTopics = {
    "Object-Oriented Programming (OOPs)": [
      { title: "OOPs Concepts in Java", link: "https://www.javatpoint.com/java-oops-concepts" },
      { title: "Inheritance in Java", link: "https://www.javatpoint.com/inheritance-in-java" },
      { title: "Polymorphism in Java", link: "https://www.javatpoint.com/runtime-polymorphism-in-java" },
      { title: "Abstraction in Java", link: "https://www.javatpoint.com/abstract-class-in-java" },
      { title: "Encapsulation in Java", link: "https://www.javatpoint.com/encapsulation" },
      { title: "Interface in Java", link: "https://www.javatpoint.com/interface-in-java" },
      { title: "Constructor in Java", link: "https://www.javatpoint.com/java-constructor" }
    ],
    "Database Management System (DBMS)": [
      { title: "DBMS Tutorial", link: "https://www.javatpoint.com/dbms-tutorial" },
      { title: "ACID Properties", link: "https://www.javatpoint.com/dbms-acid-properties" },
      { title: "Normalization", link: "https://www.javatpoint.com/dbms-normalization" },
      { title: "SQL vs NoSQL", link: "https://www.javatpoint.com/sql-vs-nosql" },
      { title: "Transaction Management", link: "https://www.javatpoint.com/dbms-transaction-management" },
      { title: "Concurrency Control", link: "https://www.javatpoint.com/dbms-concurrency-control" },
      { title: "Indexing in DBMS", link: "https://www.javatpoint.com/indexing-in-dbms" },
      { title: "Keys in DBMS", link: "https://www.javatpoint.com/dbms-keys" }
    ],
    "Operating System (OS)": [
      { title: "Operating System Tutorial", link: "https://www.javatpoint.com/os-tutorial" },
      { title: "Process Management", link: "https://www.javatpoint.com/os-process-management" },
      { title: "Thread in OS", link: "https://www.javatpoint.com/what-is-the-thread" },
      { title: "Scheduling Algorithms", link: "https://www.javatpoint.com/os-scheduling-algorithms" },
      { title: "Deadlock in OS", link: "https://www.javatpoint.com/os-deadlock-introduction" },
      { title: "Memory Management", link: "https://www.javatpoint.com/os-memory-management" },
      { title: "Virtual Memory", link: "https://www.javatpoint.com/os-virtual-memory" }
    ],
    "Computer Networks": [
      { title: "Computer Network Tutorial", link: "https://www.javatpoint.com/computer-network-tutorial" },
      { title: "OSI Model", link: "https://www.javatpoint.com/osi-model" },
      { title: "TCP/IP Model", link: "https://www.javatpoint.com/tcp-ip-model" },
      { title: "HTTP vs HTTPS", link: "https://www.javatpoint.com/http-vs-https" },
      { title: "IP Addressing", link: "https://www.javatpoint.com/ip" },
      { title: "Subnetting", link: "https://www.javatpoint.com/subnetting-in-computer-network" },
      { title: "Routing Algorithms", link: "https://www.javatpoint.com/computer-network-routing-algorithm" }
    ],
    "System Design": [
      { title: "System Design Basics", link: "https://www.javatpoint.com/system-design-tutorial" },
      { title: "Load Balancing", link: "https://www.javatpoint.com/load-balancing-in-system-design" },
      { title: "Caching", link: "https://www.javatpoint.com/caching-in-system-design" },
      { title: "Database Sharding", link: "https://www.javatpoint.com/database-sharding-system-design" },
      { title: "CAP Theorem", link: "https://www.javatpoint.com/cap-theorem" },
      { title: "Microservices Architecture", link: "https://www.javatpoint.com/microservices" }
    ]
  };

  const tutorials = [
    {
      title: "Striver's A2Z DSA Course",
      description: "Complete DSA roadmap from basics to advanced with video explanations",
      link: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
      category: "DSA"
    },
    {
      title: "Blind 75 LeetCode Problems",
      description: "75 most important LeetCode problems with detailed video solutions",
      link: "https://takeuforward.org/interviews/blind-75-leetcode-problems-detailed-video-solutions",
      category: "DSA"
    },
    {
      title: "LeetCode Patterns (6-12 LPA)",
      description: "Pattern-wise problem solving approach for placement preparation",
      link: "https://seanprashad.com/leetcode-patterns/",
      category: "DSA"
    },
    {
      title: "Vinayak's LeetCode Profile",
      description: "Important questions collection and solutions",
      link: "https://leetcode.com/u/VinayakNayak10/",
      category: "Practice"
    },
    {
      title: "NeetCode Roadmap",
      description: "Curated list of LeetCode questions organized by topic",
      link: "https://neetcode.io/roadmap",
      category: "DSA"
    },
    {
      title: "GeeksforGeeks DSA Course",
      description: "Comprehensive DSA tutorials with practice problems",
      link: "https://www.geeksforgeeks.org/learn-data-structures-and-algorithms-dsa-tutorial/",
      category: "DSA"
    }
  ];

  const tabs = [
    { id: 'dsa', name: 'DSA Questions', icon: BookOpen },
    { id: 'sql', name: 'SQL Questions', icon: Database },
    { id: 'theory', name: 'Theory', icon: Brain },
    { id: 'aptitude', name: 'Aptitude', icon: Target },
    { id: 'tutorials', name: 'Best Tutorials', icon: GraduationCap }
  ];

  const getDifficultyColor = (difficulty) => {
    switch(difficulty?.toLowerCase()) {
      case 'easy': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'hard': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Interview Prep Hub
            </h1>
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:flex md:space-x-1 py-2`}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full md:w-auto flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* DSA Questions */}
        {activeTab === 'dsa' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">DSA Questions Pattern-Wise</h2>
              <p className="text-gray-600 mb-4">~100 Important LeetCode problems organized by patterns for interview preparation</p>
            </div>
            
            {Object.entries(dsaQuestions).map(([pattern, questions]) => (
              <div key={pattern} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">{pattern}</h3>
                  <p className="text-blue-100 text-sm">{questions.length} Problems</p>
                </div>
                <div className="divide-y divide-gray-200">
                  {questions.map((question, idx) => (
                    <a
                      key={idx}
                      href={question.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800 hover:text-blue-600">
                            {idx + 1}. {question.title}
                          </h4>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(question.difficulty)}`}>
                          {question.difficulty}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SQL Questions */}
        {activeTab === 'sql' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">SQL Questions from HackerRank</h2>
              <p className="text-gray-600 mb-4">~50 SQL problems organized by difficulty level</p>
            </div>

            {Object.entries(sqlQuestions).map(([difficulty, questions]) => (
              <div key={difficulty} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className={`px-6 py-4 ${
                  difficulty === 'Easy' ? 'bg-green-500' : 
                  difficulty === 'Medium' ? 'bg-yellow-500' : 
                  'bg-red-500'
                }`}>
                  <h3 className="text-xl font-bold text-white">{difficulty}</h3>
                  <p className="text-white text-sm opacity-90">{questions.length} Problems</p>
                </div>
                <div className="divide-y divide-gray-200">
                  {questions.map((question, idx) => (
                    <a
                      key={idx}
                      href={question.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                      <h4 className="font-medium text-gray-800 hover:text-blue-600">
                        {idx + 1}. {question.title}
                      </h4>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Theory */}
        {activeTab === 'theory' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Theory & Fundamentals</h2>
              <p className="text-gray-600 mb-4">Important topics with JavaTpoint resources</p>
            </div>

            {Object.entries(theoryTopics).map(([topic, links]) => (
              <div key={topic} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">{topic}</h3>
                  <p className="text-purple-100 text-sm">{links.length} Topics</p>
                </div>
                <div className="divide-y divide-gray-200">
                  {links.map((item, idx) => (
                    <a
                      key={idx}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                      <h4 className="font-medium text-gray-800 hover:text-purple-600">
                        {idx + 1}. {item.title}
                      </h4>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Aptitude */}
        {activeTab === 'aptitude' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Aptitude Practice</h2>
              <p className="text-gray-600 mb-4">Comprehensive aptitude resources from IndiaBix</p>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg shadow-lg overflow-hidden">
              <div className="p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">IndiaBix - Aptitude Section</h3>
                <p className="text-lg mb-6 opacity-90">
                  Complete aptitude preparation with questions on quantitative aptitude, logical reasoning, verbal ability, and more.
                </p>
                <a
                  href="https://www.indiabix.com/aptitude/questions-and-answers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-md"
                >
                  Start Practicing on IndiaBix →
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <a
                href="https://www.indiabix.com/aptitude/questions-and-answers/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-2">Quantitative Aptitude</h4>
                <p className="text-gray-600 text-sm">Numbers, percentages, profit & loss, time & work, and more</p>
              </a>
              
              <a
                href="https://www.indiabix.com/logical-reasoning/questions-and-answers/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-2">Logical Reasoning</h4>
                <p className="text-gray-600 text-sm">Puzzles, blood relations, coding-decoding, and patterns</p>
              </a>
              
              <a
                href="https://www.indiabix.com/verbal-ability/questions-and-answers/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-2">Verbal Ability</h4>
                <p className="text-gray-600 text-sm">Grammar, vocabulary, reading comprehension, and more</p>
              </a>
              
              <a
                href="https://www.indiabix.com/technical-mcqs/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-2">Technical MCQs</h4>
                <p className="text-gray-600 text-sm">C, C++, Java, Python, DBMS, OS, and more technical topics</p>
              </a>
            </div>
          </div>
        )}

        {/* Tutorials */}
        {activeTab === 'tutorials' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Best Tutorials for Placement</h2>
              <p className="text-gray-600 mb-4">Curated learning resources and problem sheets for interview preparation</p>
            </div>

            <div className="grid gap-6">
              {tutorials.map((tutorial, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 md:w-64 flex items-center justify-center">
                      <div className="text-center">
                        <GraduationCap size={48} className="text-white mx-auto mb-2" />
                        <span className="text-white font-semibold text-sm">{tutorial.category}</span>
                      </div>
                    </div>
                    <div className="p-6 flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{tutorial.title}</h3>
                      <p className="text-gray-600 mb-4">{tutorial.description}</p>
                      <a
                        href={tutorial.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        Visit Resource →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Resources */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Pro Tips for Interview Preparation</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Focus on understanding patterns rather than memorizing solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Practice consistently - solve at least 2-3 problems daily</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Review and revise solved problems regularly</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Time yourself when solving problems to improve speed</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Don't skip the theory - understanding fundamentals is crucial</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">Interview Prep Hub</p>
            <p className="text-gray-400 text-sm">Your one-stop platform for placement preparation</p>
            <div className="mt-4 text-gray-400 text-xs">
              <p>Resources curated for 6-12 LPA interview preparation</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default InterviewPrepPlatform;
"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var user, pathsData, _i, pathsData_1, path, createdPath;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Start seeding...');
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                id: 'user_1',
                                name: 'Developer',
                                totalPoints: 0,
                            },
                        })];
                case 1:
                    user = _a.sent();
                    console.log("Created user with id: ".concat(user.id));
                    pathsData = [
                        {
                            id: 1,
                            title: "AI Fundamentals",
                            description: "Learn the core concepts of Artificial Intelligence, from logic to neural networks.",
                            icon: "🧠",
                            lessons: [
                                {
                                    order: 1,
                                    title: "What is AI?",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "What does AI stand for?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Artificial Intelligence", "Automated Interface", "Application Integration", "Advanced Information"]),
                                            correctAnswerIndex: 0,
                                            hint: "It simulates human thinking...",
                                        },
                                        {
                                            order: 2,
                                            questionText: "Which field enables computers to learn from data?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Cybersecurity", "Machine Learning", "Web Development", "Blockchain"]),
                                            correctAnswerIndex: 1,
                                            hint: "It's a subset of AI...",
                                        },
                                        {
                                            order: 3,
                                            questionText: "What is a Neural Network modeled after?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["A spider web", "A computer network", "The human brain", "A solar system"]),
                                            correctAnswerIndex: 2,
                                            hint: "It has 'neurons' and 'synapses'...",
                                        }
                                    ]
                                },
                                {
                                    order: 2,
                                    title: "History of AI",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "Who is considered the father of computer science and AI?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Alan Turing", "Bill Gates", "Steve Jobs", "Elon Musk"]),
                                            correctAnswerIndex: 0,
                                            hint: "He has a famous test named after him...",
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: 2,
                            title: "Python 101",
                            description: "Master the syntax, data structures, and algorithms in Python.",
                            icon: "🐍",
                            lessons: [
                                {
                                    order: 1,
                                    title: "Variables & Loops",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "How do you print 'Hello' in Python?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["echo 'Hello'", "console.log('Hello')", "print('Hello')", "System.out.print('Hello')"]),
                                            correctAnswerIndex: 2,
                                            hint: "It's the simplest built-in output function...",
                                        },
                                        {
                                            order: 2,
                                            questionText: "Which of these is a Python List?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"]),
                                            correctAnswerIndex: 1,
                                            hint: "It uses square brackets...",
                                        },
                                        {
                                            order: 3,
                                            questionText: "What keyword is used to define a function?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["func", "function", "def", "fn"]),
                                            correctAnswerIndex: 2,
                                            hint: "Short for 'define'...",
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: 3,
                            title: "Data Structures",
                            description: "Build a strong foundation in computer science with advanced data structures.",
                            icon: "🏗️",
                            lessons: [
                                {
                                    order: 1,
                                    title: "Arrays & Lists",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "Which data structure uses LIFO?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Queue", "Stack", "Array", "Tree"]),
                                            correctAnswerIndex: 1,
                                            hint: "Think of a pile of plates...",
                                        },
                                        {
                                            order: 2,
                                            questionText: "What is the time complexity of binary search?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["O(1)", "O(n)", "O(log n)", "O(n^2)"]),
                                            correctAnswerIndex: 2,
                                            hint: "It halves the search space each step...",
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: 4,
                            title: "Web Development",
                            description: "From HTML to modern frameworks like React and Next.js.",
                            icon: "🌐",
                            lessons: [
                                {
                                    order: 1,
                                    title: "HTML & CSS",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "What does HTML stand for?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlinks and Text Markup", "Home Tool Markup Language"]),
                                            correctAnswerIndex: 0,
                                            hint: "It's about 'Hyper Text'...",
                                        },
                                        {
                                            order: 2,
                                            questionText: "Which language is used for styling web pages?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["HTML", "JavaScript", "Python", "CSS"]),
                                            correctAnswerIndex: 3,
                                            hint: "Cascading Style Sheets...",
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: 5,
                            title: "Machine Learning",
                            description: "Dive deep into supervised and unsupervised learning algorithms.",
                            icon: "🤖",
                            lessons: [
                                {
                                    order: 1,
                                    title: "Intro to ML",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "What is Supervised Learning?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Learning without labels", "Learning with labeled data", "Learning by playing games", "Learning by deleting data"]),
                                            correctAnswerIndex: 1,
                                            hint: "The data acts as a 'supervisor' giving answers...",
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            id: 6,
                            title: "Cloud & DevOps",
                            description: "Deploy scalable applications with Docker, Kubernetes, and AWS.",
                            icon: "☁️",
                            lessons: [
                                {
                                    order: 1,
                                    title: "Deploy apps",
                                    questions: [
                                        {
                                            order: 1,
                                            questionText: "What is Docker used for?",
                                            type: "multiple-choice",
                                            options: JSON.stringify(["Styling websites", "Containerizing applications", "Querying databases", "Creating 3D models"]),
                                            correctAnswerIndex: 1,
                                            hint: "Think of shipping containers...",
                                        }
                                    ]
                                }
                            ]
                        }
                    ];
                    _i = 0, pathsData_1 = pathsData;
                    _a.label = 2;
                case 2:
                    if (!(_i < pathsData_1.length)) return [3 /*break*/, 5];
                    path = pathsData_1[_i];
                    return [4 /*yield*/, prisma.learningPath.create({
                            data: {
                                id: path.id,
                                title: path.title,
                                description: path.description,
                                icon: path.icon,
                                lessons: {
                                    create: path.lessons.map(function (lesson) { return ({
                                        order: lesson.order,
                                        title: lesson.title,
                                        questions: {
                                            create: lesson.questions.map(function (q) { return ({
                                                order: q.order,
                                                questionText: q.questionText,
                                                type: q.type,
                                                options: q.options,
                                                correctAnswerIndex: q.correctAnswerIndex,
                                                hint: q.hint
                                            }); })
                                        }
                                    }); })
                                }
                            }
                        })];
                case 3:
                    createdPath = _a.sent();
                    console.log("Created learning path: ".concat(createdPath.title));
                    _a.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5: 
                // Pre-complete some lessons for the test user to show progress on the dashboard
                return [4 /*yield*/, prisma.userProgress.create({
                        data: {
                            userId: user.id,
                            lessonId: 1, // AI Fundamentals - What is AI?
                            score: 30
                        }
                    })];
                case 6:
                    // Pre-complete some lessons for the test user to show progress on the dashboard
                    _a.sent();
                    console.log('Seeding finished.');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .then(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); })
    .catch(function (e) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                console.error(e);
                return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                process.exit(1);
                return [2 /*return*/];
        }
    });
}); });

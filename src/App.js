import React, { useState, useEffect, useRef } from 'react';
import {
  User, Building, Wallet, CheckCircle, XCircle, Clock, FileText, Upload, Search, Settings,
  LogOut, Plus, ArrowLeft, Trash2, Edit, Eye, Users, DollarSign, Receipt, Calendar, Tag,
  MessageSquare, AlertTriangle, Download, Mail, Phone, MapPin, CreditCard, BarChart3,
  ChevronDown, ChevronUp, Info, Loader, FileImage, EyeOff, EyeIcon, Lock, Globe,
  Shield, TrendingUp, Activity, UserCheck, UserPlus, UserX, UserMinus, UserCog,
  UserCircle, UserRound,  UserRoundCheck, UserRoundX,
  UserRoundCog, UserRoundShield, UserRoundKey, UserRoundLock, UserRoundGlobe,
  UserRoundBuilding, UserRoundWallet, UserRoundReceipt, UserRoundSettings,
  UserRoundLogOut
} from 'lucide-react';

const App = () => {
  // State management
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [companies, setCompanies] = useState([]);
  const [users, setUsers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [approvalRules, setApprovalRules] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [formData, setFormData] = useState({});
  const [countries, setCountries] = useState([]);
  const [currencyRates, setCurrencyRates] = useState({});
  const [ocrProcessing, setOcrProcessing] = useState(false);
  const [ocrResult, setOcrResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const fileInputRef = useRef(null);

  // Load countries data from REST Countries API
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,currencies');
        const data = await response.json();
        const countryList = data
          .filter(country => country.currencies && Object.keys(country.currencies).length > 0)
          .map(country => ({
            name: country.name.common,
            currencies: country.currencies
          }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setCountries(countryList);
      } catch (error) {
        console.error('Error fetching countries:', error);
        // Fallback to essential countries from requirements
        const fallbackCountries = [
          { name: "United States", currencies: { USD: { name: "US Dollar", symbol: "$" } } },
          { name: "United Kingdom", currencies: { GBP: { name: "British Pound", symbol: "£" } } },
          { name: "European Union", currencies: { EUR: { name: "Euro", symbol: "€" } } },
          { name: "Japan", currencies: { JPY: { name: "Japanese Yen", symbol: "¥" } } },
          { name: "India", currencies: { INR: { name: "Indian Rupee", symbol: "₹" } } },
          { name: "Canada", currencies: { CAD: { name: "Canadian Dollar", symbol: "C$" } } },
          { name: "Australia", currencies: { AUD: { name: "Australian Dollar", symbol: "A$" } } },
          { name: "Switzerland", currencies: { CHF: { name: "Swiss Franc", symbol: "CHF" } } },
          { name: "China", currencies: { CNY: { name: "Chinese Yuan", symbol: "¥" } } },
          { name: "Brazil", currencies: { BRL: { name: "Brazilian Real", symbol: "R$" } } }
        ];
        setCountries(fallbackCountries);
      }
    };

    loadCountries();
  }, []);

  // Load currency rates
  const loadCurrencyRates = async (baseCurrency) => {
    if (!baseCurrency) return;

    try {
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${baseCurrency}`);
      const data = await response.json();
      setCurrencyRates(data.rates);
    } catch (error) {
      console.error('Error fetching currency rates:', error);
      // Create comprehensive fallback rates based on typical values
      const fallbackRates = {
        USD: 1.0,
        EUR: 0.93,
        GBP: 0.81,
        JPY: 150.5,
        INR: 83.5,
        CAD: 1.37,
        AUD: 1.54,
        CHF: 0.89,
        CNY: 7.25,
        BRL: 5.12,
        MXN: 17.8,
        SGD: 1.35,
        NZD: 1.65,
        SEK: 10.5,
        NOK: 10.7,
        DKK: 6.9,
        PLN: 4.0,
        TRY: 32.5,
        ZAR: 18.3,
        RUB: 92.0
      };
      setCurrencyRates(fallbackRates);
    }
  };

  // Initialize with realistic mock data that matches requirements
  useEffect(() => {
    const initialCompanies = [
      {
        id: 1,
        name: "Global Tech Solutions",
        country: "United States",
        currency: "USD",
        createdAt: "2024-10-04",
        address: "123 Tech Street, San Francisco, CA 94107",
        phone: "+1 (555) 123-4567",
        email: "contact@globaltech.com"
      }
    ];

    const initialUsers = [
      {
        id: 1,
        name: "Alex Johnson",
        email: "alex@globaltech.com",
        password: "admin123",
        role: "admin",
        companyId: 1,
        createdAt: "2024-10-04",
        phone: "+1 (555) 123-4567",
        department: "Executive",
        avatar: "https://ui-avatars.com/api/?name=Alex+Johnson&background=0D8ABC&color=fff"
      },
      {
        id: 2,
        name: "Michael Chen",
        email: "michael@globaltech.com",
        password: "manager123",
        role: "manager",
        companyId: 1,
        managerId: null,
        createdAt: "2024-10-04",
        phone: "+1 (555) 234-5678",
        department: "Engineering",
        avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=10B981&color=fff"
      },
      {
        id: 3,
        name: "Sarah Williams",
        email: "sarah@globaltech.com",
        password: "employee123",
        role: "employee",
        companyId: 1,
        managerId: 2,
        createdAt: "2024-10-04",
        phone: "+1 (555) 345-6789",
        department: "Engineering",
        avatar: "https://ui-avatars.com/api/?name=Sarah+Williams&background=8B5CF6&color=fff"
      },
      {
        id: 4,
        name: "David Rodriguez",
        email: "david@globaltech.com",
        password: "finance123",
        role: "manager",
        companyId: 1,
        managerId: null,
        createdAt: "2024-10-04",
        phone: "+1 (555) 456-7890",
        department: "Finance",
        avatar: "https://ui-avatars.com/api/?name=David+Rodriguez&background=F59E0B&color=fff"
      },
      {
        id: 5,
        name: "Emma Thompson",
        email: "emma@globaltech.com",
        password: "employee456",
        role: "employee",
        companyId: 1,
        managerId: 2,
        createdAt: "2024-10-04",
        phone: "+1 (555) 567-8901",
        department: "Engineering",
        avatar: "https://ui-avatars.com/api/?name=Emma+Thompson&background=EC4899&color=fff"
      }
    ];

    const initialExpenses = [
      {
        id: 1,
        employeeId: 3,
        amount: 125.50,
        currency: "USD",
        category: "Food",
        description: "Business lunch with client at Downtown Bistro",
        date: "2024-10-04",
        status: "approved",
        approvers: [
          { userId: 2, status: "approved", comment: "Approved - valid business expense", timestamp: "2024-10-04T14:30:00", sequence: 1 }
        ],
        createdAt: "2024-10-04T12:00:00",
        receiptUrl: "https://placehold.co/400x300?text=Receipt+Downtown+Bistro",
        merchant: "Downtown Bistro",
        location: "San Francisco, CA"
      },
      {
        id: 2,
        employeeId: 5,
        amount: 2500.00,
        currency: "INR",
        category: "Travel",
        description: "Flight tickets for conference in Mumbai",
        date: "2024-10-05",
        status: "pending",
        approvers: [
          { userId: 2, status: "pending", comment: "", timestamp: null, sequence: 1 },
          { userId: 4, status: "pending", comment: "", timestamp: null, sequence: 2 }
        ],
        createdAt: "2024-10-05T09:15:00",
        receiptUrl: "https://placehold.co/400x300?text=Flight+Receipt",
        merchant: "Airline Company",
        location: "Mumbai, India"
      },
      {
        id: 3,
        employeeId: 3,
        amount: 89.99,
        currency: "USD",
        category: "Office Supplies",
        description: "Printer ink cartridges and paper",
        date: "2024-10-03",
        status: "rejected",
        approvers: [
          { userId: 2, status: "rejected", comment: "Personal expense, not business related", timestamp: "2024-10-03T16:20:00", sequence: 1 }
        ],
        createdAt: "2024-10-03T11:00:00",
        receiptUrl: "https://placehold.co/400x300?text=Office+Supplies",
        merchant: "Office Depot",
        location: "San Francisco, CA"
      }
    ];

    const initialApprovalRules = [
      {
        id: 1,
        companyId: 1,
        name: "Standard Expense Approval",
        managerApprover: true,
        approvers: [
          { userId: 4, required: true, sequence: 2 } // Finance Manager
        ],
        sequence: true,
        minApprovalPercentage: 100,
        specificApproverAutoApprove: null,
        createdAt: "2024-10-04",
        description: "All expenses require manager approval first, then finance approval"
      },
      {
        id: 2,
        companyId: 1,
        name: "High Value Expenses",
        managerApprover: true,
        approvers: [
          { userId: 4, required: true, sequence: 2 }, // Finance Manager
          { userId: 1, required: false, sequence: 3 } // Admin (CFO equivalent)
        ],
        sequence: true,
        minApprovalPercentage: 60,
        specificApproverAutoApprove: 1, // Admin auto-approves
        createdAt: "2024-10-04",
        description: "Expenses over $1000 require additional approvals, CFO can auto-approve"
      }
    ];

    setCompanies(initialCompanies);
    setUsers(initialUsers);
    setExpenses(initialExpenses);
    setApprovalRules(initialApprovalRules);

    // Load currency rates for default company
    loadCurrencyRates('USD');
  }, []);

  // Authentication functions
  const handleLogin = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      const company = companies.find(c => c.id === user.companyId);
      setSelectedCompany(company);
      loadCurrencyRates(company?.currency);

      if (user.role === 'admin') {
        setCurrentView('admin-dashboard');
      } else if (user.role === 'manager') {
        setCurrentView('manager-dashboard');
      } else {
        setCurrentView('employee-dashboard');
      }
    } else {
      setError('Invalid credentials. Please check your email and password.');
    }
  };

  const handleSignup = (name, email, password, countryName) => {
    const country = countries.find(c => c.name === countryName);
    if (!country) {
      setError('Please select a valid country');
      return;
    }

    const currencyCode = Object.keys(country.currencies)[0];

    // Create new company
    const newCompany = {
      id: companies.length + 1,
      name: `${name}'s Company`,
      country: countryName,
      currency: currencyCode,
      createdAt: new Date().toISOString().split('T')[0],
      address: '',
      phone: '',
      email: email
    };

    setCompanies(prev => [...prev, newCompany]);

    // Create admin user
    const newUser = {
      id: users.length + 1,
      name: name,
      email: email,
      password: password,
      role: 'admin',
      companyId: newCompany.id,
      createdAt: new Date().toISOString().split('T')[0],
      phone: '',
      department: 'Executive',
      avatar: `https://ui-avatars.com/api/?name=${name}&background=0D8ABC&color=fff`
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setSelectedCompany(newCompany);
    loadCurrencyRates(currencyCode);
    setCurrentView('admin-dashboard');
  };

  // Enhanced OCR Simulation with realistic receipt data
  const simulateOCR = (file) => {
    setOcrProcessing(true);
    setError('');

    // Simulate OCR processing delay
    setTimeout(() => {
      try {
        // Generate realistic OCR results based on file type
        const mockOCRData = {
          amount: Math.floor(Math.random() * 500) + 25.50,
          currency: selectedCompany?.currency || 'USD',
          date: new Date().toISOString().split('T')[0],
          description: 'Business expense - receipt scanned',
          category: ['Food', 'Travel', 'Office Supplies', 'Entertainment'][Math.floor(Math.random() * 4)],
          merchant: ['Downtown Cafe', 'Airline Express', 'Office Depot', 'Tech Conference'][Math.floor(Math.random() * 4)],
          location: 'San Francisco, CA'
        };

        setOcrResult(mockOCRData);
        setFormData(prev => ({
          ...prev,
          ...mockOCRData,
          receiptFile: file
        }));

        setOcrProcessing(false);
      } catch (error) {
        setError('OCR processing failed. Please try again.');
        setOcrProcessing(false);
      }
    }, 2500);
  };

  // Get appropriate approval rule based on expense amount
  const getApprovalRuleForExpense = (amount, currency) => {
    const convertedAmount = convertCurrency(amount, currency, selectedCompany?.currency || 'USD');
    // High value rule for amounts over $1000 equivalent
    if (convertedAmount > 1000) {
      return approvalRules.find(r => r.companyId === selectedCompany?.id && r.name.includes('High Value'));
    }
    return approvalRules.find(r => r.companyId === selectedCompany?.id && r.name.includes('Standard'));
  };

  // Create expense with proper approval workflow
  const createExpense = (expenseData) => {
    const rule = getApprovalRuleForExpense(expenseData.amount, expenseData.currency);

    let initialApprovers = [];

    if (rule) {
      // Add manager as first approver if enabled
      if (rule.managerApprover) {
        const employee = users.find(u => u.id === currentUser.id);
        if (employee?.managerId) {
          initialApprovers.push({
            userId: employee.managerId,
            status: 'pending',
            comment: '',
            timestamp: null,
            sequence: 1
          });
        }
      }

      // Add additional approvers from rule
      rule.approvers.forEach(approver => {
        if (!initialApprovers.find(a => a.userId === approver.userId)) {
          initialApprovers.push({
            userId: approver.userId,
            status: 'pending',
            comment: '',
            timestamp: null,
            sequence: approver.sequence
          });
        }
      });

      // Sort by sequence
      initialApprovers.sort((a, b) => a.sequence - b.sequence);
    }

    const newExpense = {
      id: expenses.length + 1,
      ...expenseData,
      status: initialApprovers.length > 0 ? 'pending' : 'approved',
      approvers: initialApprovers,
      createdAt: new Date().toISOString(),
      receiptUrl: expenseData.receiptUrl || null
    };

    setExpenses(prev => [...prev, newExpense]);
    return newExpense;
  };

  // Enhanced approval logic with all conditional rules from requirements
  const updateExpenseStatus = (expenseId, status, approverId, comment) => {
    setExpenses(prevExpenses =>
      prevExpenses.map(expense => {
        if (expense.id === expenseId) {
          const approverIndex = expense.approvers.findIndex(a => a.userId === approverId);

          if (approverIndex >= 0) {
            const updatedApprovers = [...expense.approvers];
            updatedApprovers[approverIndex] = {
              ...updatedApprovers[approverIndex],
              status: status,
              comment: comment,
              timestamp: new Date().toISOString()
            };

            // Apply approval logic based on requirements
            let finalStatus = expense.status;
            const rule = getApprovalRuleForExpense(expense.amount, expense.currency);

            if (status === 'approved') {
              // Check specific approver auto-approve (CFO rule)
              if (rule?.specificApproverAutoApprove === approverId) {
                finalStatus = 'approved';
              }
              // Check percentage rule
              else if (rule?.minApprovalPercentage && rule.minApprovalPercentage > 0) {
                const approvedCount = updatedApprovers.filter(a => a.status === 'approved').length;
                const totalCount = updatedApprovers.length;
                const percentage = (approvedCount / totalCount) * 100;

                // Hybrid rule: percentage OR specific approver
                if (percentage >= rule.minApprovalPercentage) {
                  finalStatus = 'approved';
                }
                // Sequential approval with percentage
                else if (rule.sequence) {
                  const currentSequence = updatedApprovers[approverIndex].sequence;
                  const nextApprovers = updatedApprovers.filter(a =>
                    a.sequence > currentSequence && a.status === 'pending'
                  );

                  if (nextApprovers.length === 0) {
                    finalStatus = 'approved';
                  }
                }
              }
              // Sequential approval without percentage
              else if (rule?.sequence) {
                const currentSequence = updatedApprovers[approverIndex].sequence;
                const nextApprovers = updatedApprovers.filter(a =>
                  a.sequence > currentSequence && a.status === 'pending'
                );

                if (nextApprovers.length === 0) {
                  finalStatus = 'approved';
                }
              }
              // Simple approval - all required approvers must approve
              else {
                const requiredApprovers = updatedApprovers.filter(a =>
                  rule?.approvers.find(r => r.userId === a.userId)?.required
                );

                if (requiredApprovers.length === 0 ||
                    requiredApprovers.every(a => a.status === 'approved')) {
                  finalStatus = 'approved';
                }
              }
            } else if (status === 'rejected') {
              finalStatus = 'rejected';
            }

            return { ...expense, approvers: updatedApprovers, status: finalStatus };
          }
        }
        return expense;
      })
    );
  };

  // Currency conversion with proper error handling
  const convertCurrency = (amount, fromCurrency, toCurrency) => {
    if (!amount || !fromCurrency || !toCurrency) return 0;
    if (fromCurrency === toCurrency) return amount;
    if (!currencyRates[fromCurrency] || !currencyRates[toCurrency]) {
      console.warn(`Currency conversion not available for ${fromCurrency} to ${toCurrency}`);
      return amount;
    }

    const baseAmount = amount / currencyRates[fromCurrency];
    const convertedAmount = baseAmount * currencyRates[toCurrency];
    return Math.round(convertedAmount * 100) / 100;
  };

  // Helper functions for role-based views
  const getPendingExpensesForUser = (userId) => {
    return expenses.filter(expense =>
      expense.status === 'pending' &&
      expense.approvers.some(a => a.userId === userId && a.status === 'pending')
    );
  };

  const getTeamExpenses = (managerId) => {
    const teamMemberIds = users
      .filter(u => u.managerId === managerId)
      .map(u => u.id);

    return expenses.filter(expense => teamMemberIds.includes(expense.employeeId));
  };

  const getEmployeeExpenses = (employeeId) => {
    return expenses.filter(expense => expense.employeeId === employeeId);
  };

  // Sidebar Navigation Component
  const Sidebar = ({ role }) => (
    <div className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64">
        <div className="flex flex-col h-0 flex-1 bg-gradient-to-b from-indigo-900 to-indigo-800">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <div className="bg-white p-2 rounded-lg">
                <Building className="h-8 w-8 text-indigo-600" />
              </div>
              <span className="ml-3 text-xl font-bold text-white">ExpenseManager</span>
            </div>
            <nav className="mt-5 flex-1 px-2 space-y-1">
              {role === 'admin' && (
                <>
                  <button
                    onClick={() => setCurrentView('admin-dashboard')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'admin-dashboard'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => setCurrentView('admin-users')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'admin-users'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Users className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    User Management
                  </button>
                  <button
                    onClick={() => setCurrentView('admin-rules')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'admin-rules'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Settings className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Approval Rules
                  </button>
                  <button
                    onClick={() => setCurrentView('admin-expenses')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'admin-expenses'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Receipt className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    All Expenses
                  </button>
                </>
              )}

              {role === 'manager' && (
                <>
                  <button
                    onClick={() => setCurrentView('manager-dashboard')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'manager-dashboard'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => setCurrentView('manager-pending')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'manager-pending'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Clock className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Pending Approvals
                  </button>
                  <button
                    onClick={() => setCurrentView('manager-team')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'manager-team'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Users className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Team Expenses
                  </button>
                </>
              )}

              {role === 'employee' && (
                <>
                  <button
                    onClick={() => setCurrentView('employee-dashboard')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'employee-dashboard'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => setCurrentView('employee-expenses')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'employee-expenses'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Receipt className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    My Expenses
                  </button>
                  <button
                    onClick={() => setCurrentView('employee-submit')}
                    className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                      currentView === 'employee-submit'
                        ? 'bg-indigo-700 text-white shadow-lg'
                        : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Plus className="mr-3 h-5 w-5 text-indigo-300 group-hover:text-white" />
                    Submit Expense
                  </button>
                </>
              )}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-indigo-700 p-4">
            <div className="flex-shrink-0 w-full group block">
              <div className="flex items-center">
                <img className="inline-block h-10 w-10 rounded-full" src={currentUser?.avatar || `https://ui-avatars.com/api/?name=${currentUser?.name}&background=0D8ABC&color=fff`} alt="" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-white truncate">{currentUser?.name}</p>
                  <p className="text-xs font-medium text-indigo-300 truncate capitalize">{currentUser?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Header Component
  const Header = () => (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center ml-4 md:ml-0">
              <div className="bg-indigo-100 p-2 rounded-lg">
                <Building className="h-8 w-8 text-indigo-600" />
              </div>
              <span className="ml-3 text-xl font-bold text-gray-900 hidden md:block">ExpenseManager</span>
            </div>
          </div>
          <div className="flex items-center">
            <div className="relative ml-3">
              <div className="flex items-center">
                <span className="mr-4 text-sm font-medium text-gray-700 hidden sm:block">{currentUser?.name}</span>
                <button
                  onClick={() => setCurrentView('login')}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );

  // Main Views
  const LoginView = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-full inline-block mb-4 shadow-lg">
            <Building className="w-12 h-12 text-white mx-auto" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Expense Manager</h1>
          <p className="text-gray-600">Sign in to your account to manage expenses</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={(e) => {
          e.preventDefault();
          setError('');
          const formData = new FormData(e.target);
          handleLogin(formData.get('email'), formData.get('password'));
        }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                name="email"
                required
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {showPassword ? <Eye className="h-5 w-5 text-gray-400" /> : <EyeOff className="h-5 w-5 text-gray-400" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setCurrentView('signup');
              setError('');
            }}
            className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center justify-center"
          >
            <UserPlus className="h-4 w-4 mr-1" />
            Don't have an account? Sign Up
          </button>
        </div>
      </div>
    </div>
  );

  const SignupView = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-full inline-block mb-4 shadow-lg">
            <Building className="w-12 h-12 text-white mx-auto" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-600">Set up your company and start managing expenses</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={(e) => {
          e.preventDefault();
          setError('');
          const formData = new FormData(e.target);
          handleSignup(
            formData.get('name'),
            formData.get('email'),
            formData.get('password'),
            formData.get('country')
          );
        }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                name="name"
                required
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                name="email"
                required
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {showPassword ? <Eye className="h-5 w-5 text-gray-400" /> : <EyeOff className="h-5 w-5 text-gray-400" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Globe className="h-5 w-5 text-gray-400" />
              </div>
              <select
                name="country"
                required
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
              >
                <option value="">Select your country</option>
                {countries.map(country => (
                  <option key={country.name} value={country.name}>
                    {country.name} ({Object.keys(country.currencies)[0]})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setCurrentView('login');
              setError('');
            }}
            className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center justify-center"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Already have an account? Sign In
          </button>
        </div>
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar role="admin" />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
            {currentView === 'admin-dashboard' && (
              <div>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                  <p className="text-gray-600 mt-2">Welcome back, {currentUser?.name}. Manage your company's expense system.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-blue-400 rounded-lg">
                        <Users className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Total Users</p>
                        <p className="text-2xl font-bold">{users.filter(u => u.companyId === selectedCompany?.id).length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-green-400 rounded-lg">
                        <Wallet className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Total Expenses</p>
                        <p className="text-2xl font-bold">{expenses.filter(e => users.find(u => u.id === e.employeeId)?.companyId === selectedCompany?.id).length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-400 to-green-500 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-green-300 rounded-lg">
                        <CheckCircle className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Approved</p>
                        <p className="text-2xl font-bold">{expenses.filter(e => e.status === 'approved' && users.find(u => u.id === e.employeeId)?.companyId === selectedCompany?.id).length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-yellow-400 rounded-lg">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Pending</p>
                        <p className="text-2xl font-bold">{expenses.filter(e => e.status === 'pending' && users.find(u => u.id === e.employeeId)?.companyId === selectedCompany?.id).length}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                      {expenses
                        .filter(e => users.find(u => u.id === e.employeeId)?.companyId === selectedCompany?.id)
                        .slice(0, 5)
                        .map(expense => {
                          const employee = users.find(u => u.id === expense.employeeId);
                          const convertedAmount = convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD');

                          return (
                            <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center">
                                <div className="p-2 bg-indigo-100 rounded-full">
                                  <Receipt className="h-5 w-5 text-indigo-600" />
                                </div>
                                <div className="ml-3">
                                  <p className="text-sm font-medium text-gray-900">{employee?.name || 'Unknown'} - {expense.category}</p>
                                  <p className="text-xs text-gray-500">{expense.description}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  expense.status === 'approved' ? 'bg-green-100 text-green-800' :
                                  expense.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {expense.status}
                                </span>
                                <span className="text-sm font-medium text-gray-900">
                                  {convertedAmount} {selectedCompany?.currency}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Team Overview</h2>
                    <div className="space-y-4">
                      {users.filter(u => u.companyId === selectedCompany?.id && u.role !== 'admin').map(user => (
                        <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">{user.name}</p>
                              <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-medium text-gray-500 capitalize">{user.role}</span>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {getEmployeeExpenses(user.id).filter(e => e.status === 'pending').length} pending
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentView === 'admin-users' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-600 mt-2">Manage users, roles, and reporting relationships</p>
                  </div>
                  <button
                    onClick={() => {
                      setModalType('createUser');
                      setFormData({});
                      setShowModal(true);
                    }}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add User
                  </button>
                </div>

                <div className="bg-white shadow rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manager</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {users.filter(u => u.companyId === selectedCompany?.id).map(user => (
                          <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                  <div className="text-sm text-gray-500">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                                user.role === 'manager' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.department}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {user.managerId ? users.find(u => u.id === user.managerId)?.name || 'N/A' : 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button
                                onClick={() => {
                                  setSelectedUser(user);
                                  setModalType('editUser');
                                  setFormData(user);
                                  setShowModal(true);
                                }}
                                className="text-indigo-600 hover:text-indigo-900 mr-3"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm('Are you sure you want to delete this user?')) {
                                    setUsers(users.filter(u => u.id !== user.id));
                                  }
                                }}
                                className="text-red-600 hover:text-red-900"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {currentView === 'admin-rules' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Approval Rules</h1>
                    <p className="text-gray-600 mt-2">Configure flexible approval workflows with conditional rules</p>
                  </div>
                  <button
                    onClick={() => {
                      setModalType('createRule');
                      setFormData({});
                      setShowModal(true);
                    }}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Rule
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {approvalRules.filter(r => r.companyId === selectedCompany?.id).map(rule => (
                    <div key={rule.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold text-gray-900">{rule.name}</h3>
                          <button
                            onClick={() => {
                              setSelectedUser(rule);
                              setModalType('editRule');
                              setFormData(rule);
                              setShowModal(true);
                            }}
                            className="text-indigo-600 hover:text-indigo-900"
                          >
                            <Edit className="h-5 w-5" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{rule.description}</p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <span className="text-sm text-gray-500">Manager First:</span>
                            <span className="ml-2 text-sm font-medium text-gray-900">{rule.managerApprover ? 'Yes' : 'No'}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm text-gray-500">Sequential:</span>
                            <span className="ml-2 text-sm font-medium text-gray-900">{rule.sequence ? 'Yes' : 'No'}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm text-gray-500">Min Approval:</span>
                            <span className="ml-2 text-sm font-medium text-gray-900">{rule.minApprovalPercentage}%</span>
                          </div>
                          {rule.specificApproverAutoApprove && (
                            <div className="flex items-center">
                              <span className="text-sm text-gray-500">Auto Approve:</span>
                              <span className="ml-2 text-sm font-medium text-gray-900">
                                {users.find(u => u.id === rule.specificApproverAutoApprove)?.name || 'N/A'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentView === 'admin-expenses' && (
              <div>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900">All Expenses</h1>
                  <p className="text-gray-600 mt-2">View and manage all expense submissions across your company</p>
                </div>

                <div className="bg-white shadow rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expense</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {expenses.filter(e => users.find(u => u.id === e.employeeId)?.companyId === selectedCompany?.id).map(expense => {
                          const employee = users.find(u => u.id === expense.employeeId);
                          const convertedAmount = convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD');

                          return (
                            <tr key={expense.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{expense.category}</div>
                                  <div className="text-sm text-gray-500">{expense.description}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <img className="h-8 w-8 rounded-full" src={employee?.avatar || `https://ui-avatars.com/api/?name=${employee?.name}&background=0D8ABC&color=fff`} alt="" />
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{employee?.name || 'Unknown'}</div>
                                    <div className="text-sm text-gray-500">{employee?.department || 'N/A'}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {expense.amount} {expense.currency} ({convertedAmount} {selectedCompany?.currency})
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  expense.status === 'approved' ? 'bg-green-100 text-green-800' :
                                  expense.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {expense.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.date}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                  onClick={() => {
                                    setSelectedExpense(expense);
                                    setCurrentView('expense-detail');
                                  }}
                                  className="text-indigo-600 hover:text-indigo-900"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );

  const EmployeeDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar role="employee" />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
            {currentView === 'employee-dashboard' && (
              <div>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900">Welcome, {currentUser?.name}!</h1>
                  <p className="text-gray-600 mt-2">Submit and track your expense claims</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-blue-400 rounded-lg">
                        <Receipt className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Total Expenses</p>
                        <p className="text-2xl font-bold">{getEmployeeExpenses(currentUser.id).length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-green-400 rounded-lg">
                        <CheckCircle className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Approved</p>
                        <p className="text-2xl font-bold">{getEmployeeExpenses(currentUser.id).filter(e => e.status === 'approved').length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-red-400 rounded-lg">
                        <XCircle className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Rejected</p>
                        <p className="text-2xl font-bold">{getEmployeeExpenses(currentUser.id).filter(e => e.status === 'rejected').length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-yellow-400 rounded-lg">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Pending</p>
                        <p className="text-2xl font-bold">{getEmployeeExpenses(currentUser.id).filter(e => e.status === 'pending').length}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Submit New Expense</h2>
                    <button
                      onClick={() => setCurrentView('employee-submit')}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-4 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      <Plus className="h-5 w-5 mr-2 inline" />
                      Submit New Expense
                    </button>
                  </div>

                  <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">My Expenses</h2>
                    <button
                      onClick={() => setCurrentView('employee-expenses')}
                      className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-medium py-4 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      <Receipt className="h-5 w-5 mr-2 inline" />
                      View My Expenses
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentView === 'employee-expenses' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">My Expenses</h1>
                    <p className="text-gray-600 mt-2">Track the status of all your submitted expenses</p>
                  </div>
                </div>

                <div className="bg-white shadow rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expense</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {getEmployeeExpenses(currentUser.id).map(expense => {
                          const convertedAmount = convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD');

                          return (
                            <tr key={expense.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{expense.category}</div>
                                  <div className="text-sm text-gray-500">{expense.description}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {expense.amount} {expense.currency} ({convertedAmount} {selectedCompany?.currency})
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  expense.status === 'approved' ? 'bg-green-100 text-green-800' :
                                  expense.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {expense.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.date}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                  onClick={() => {
                                    setSelectedExpense(expense);
                                    setCurrentView('expense-detail');
                                  }}
                                  className="text-indigo-600 hover:text-indigo-900"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {currentView === 'employee-submit' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Submit New Expense</h1>
                    <p className="text-gray-600 mt-2">Fill in the details or upload a receipt for OCR processing</p>
                  </div>
                </div>

                <div className="bg-white shadow rounded-xl overflow-hidden">
                  <div className="px-6 py-8">
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const expenseData = {
                        employeeId: currentUser.id,
                        amount: parseFloat(formData.amount || e.target.amount.value),
                        currency: formData.currency || e.target.currency.value,
                        category: formData.category || e.target.category.value,
                        description: formData.description || e.target.description.value,
                        date: formData.date || e.target.date.value,
                        receiptUrl: formData.receiptUrl || null,
                        merchant: formData.merchant || 'N/A',
                        location: formData.location || 'N/A'
                      };

                      if (!expenseData.amount || !expenseData.category || !expenseData.description || !expenseData.date) {
                        setError('Please fill in all required fields');
                        return;
                      }

                      createExpense(expenseData);
                      setCurrentView('employee-expenses');
                    }} className="space-y-6">
                      {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                          {error}
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Amount *</label>
                          <input
                            type="number"
                            name="amount"
                            required
                            step="0.01"
                            defaultValue={formData.amount || ''}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                            placeholder="100.00"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Currency *</label>
                          <select
                            name="currency"
                            required
                            defaultValue={formData.currency || selectedCompany?.currency || 'USD'}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          >
                            <option value="">Select currency</option>
                            {Object.keys(currencyRates).length > 0 ? (
                              Object.keys(currencyRates).map(currency => (
                                <option key={currency} value={currency}>{currency}</option>
                              ))
                            ) : (
                              <option value={selectedCompany?.currency || 'USD'}>{selectedCompany?.currency || 'USD'}</option>
                            )}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                          <select
                            name="category"
                            required
                            defaultValue={formData.category || ''}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          >
                            <option value="">Select category</option>
                            <option value="Food">Food</option>
                            <option value="Travel">Travel</option>
                            <option value="Office Supplies">Office Supplies</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Accommodation">Accommodation</option>
                            <option value="Transportation">Transportation</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                          <input
                            type="date"
                            name="date"
                            required
                            defaultValue={formData.date || new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                        <textarea
                          name="description"
                          required
                          defaultValue={formData.description || ''}
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          placeholder="Describe your expense..."
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Merchant/Restaurant Name</label>
                          <input
                            type="text"
                            name="merchant"
                            defaultValue={formData.merchant || ''}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                            placeholder="e.g., Downtown Bistro"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                          <input
                            type="text"
                            name="location"
                            defaultValue={formData.location || ''}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                            placeholder="e.g., San Francisco, CA"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Receipt</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-lg">
                          <div className="space-y-1 text-center">
                            <FileImage className="mx-auto h-12 w-12 text-gray-400" />
                            <div className="flex text-sm text-gray-600">
                              <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                <span>Upload a file</span>
                                <input
                                  type="file"
                                  className="sr-only"
                                  onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                      simulateOCR(file);
                                    }
                                  }}
                                  accept="image/*"
                                />
                              </label>
                              <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                            {ocrProcessing && (
                              <div className="text-sm text-indigo-600 flex items-center justify-center">
                                <Loader className="h-4 w-4 mr-1 animate-spin" />
                                Processing OCR...
                              </div>
                            )}
                            {ocrResult && (
                              <div className="text-sm text-green-600 flex items-center justify-center">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                OCR completed successfully!
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-4">
                        <button
                          type="button"
                          onClick={() => setCurrentView('employee-dashboard')}
                          className="bg-white py-3 px-6 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                        >
                          Submit Expense
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );

  const ManagerDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar role="manager" />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
            {currentView === 'manager-dashboard' && (
              <div>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
                  <p className="text-gray-600 mt-2">Welcome back, {currentUser?.name}. Review and approve team expenses.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-blue-400 rounded-lg">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Pending Approvals</p>
                        <p className="text-2xl font-bold">
                          {getPendingExpensesForUser(currentUser.id).length}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-green-400 rounded-lg">
                        <Users className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Team Members</p>
                        <p className="text-2xl font-bold">
                          {users.filter(u => u.managerId === currentUser.id).length}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-purple-400 rounded-lg">
                        <Receipt className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Team Expenses</p>
                        <p className="text-2xl font-bold">
                          {getTeamExpenses(currentUser.id).length}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center">
                      <div className="p-3 bg-cyan-400 rounded-lg">
                        <Wallet className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium">Total Amount</p>
                        <p className="text-2xl font-bold">
                          {getTeamExpenses(currentUser.id)
                            .reduce((sum, expense) => sum + convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD'), 0)
                            .toLocaleString('en-US', { style: 'currency', currency: selectedCompany?.currency || 'USD' })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Pending Approvals</h2>
                    <div className="space-y-4">
                      {getPendingExpensesForUser(currentUser.id).map(expense => {
                        const employee = users.find(u => u.id === expense.employeeId);
                        const convertedAmount = convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD');

                        return (
                          <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center">
                              <img className="h-10 w-10 rounded-full" src={employee?.avatar || `https://ui-avatars.com/api/?name=${employee?.name}&background=0D8ABC&color=fff`} alt="" />
                              <div className="ml-3">
                                <p className="text-sm font-medium text-gray-900">{employee?.name || 'Unknown'} - {expense.category}</p>
                                <p className="text-xs text-gray-500">{expense.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-900">
                                {convertedAmount} {selectedCompany?.currency}
                              </span>
                              <button
                                onClick={() => {
                                  setSelectedExpense(expense);
                                  setCurrentView('approve-expense');
                                }}
                                className="text-indigo-600 hover:text-indigo-900"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Team Overview</h2>
                    <div className="space-y-4">
                      {users.filter(u => u.managerId === currentUser.id).map(user => (
                        <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">{user.name}</p>
                              <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-medium text-gray-500 capitalize">{user.role}</span>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {getEmployeeExpenses(user.id).filter(e => e.status === 'pending').length} pending
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentView === 'manager-pending' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Pending Approvals</h1>
                    <p className="text-gray-600 mt-2">Review and approve expense requests from your team</p>
                  </div>
                </div>

                <div className="bg-white shadow rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expense</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {getPendingExpensesForUser(currentUser.id).map(expense => {
                          const employee = users.find(u => u.id === expense.employeeId);
                          const convertedAmount = convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD');

                          return (
                            <tr key={expense.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{expense.category}</div>
                                  <div className="text-sm text-gray-500">{expense.description}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <img className="h-8 w-8 rounded-full" src={employee?.avatar || `https://ui-avatars.com/api/?name=${employee?.name}&background=0D8ABC&color=fff`} alt="" />
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{employee?.name || 'Unknown'}</div>
                                    <div className="text-sm text-gray-500">{employee?.department || 'N/A'}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {expense.amount} {expense.currency} ({convertedAmount} {selectedCompany?.currency})
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.date}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                  onClick={() => {
                                    setSelectedExpense(expense);
                                    setCurrentView('approve-expense');
                                  }}
                                  className="text-indigo-600 hover:text-indigo-900 mr-3"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {currentView === 'manager-team' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Team Expenses</h1>
                    <p className="text-gray-600 mt-2">View all expenses submitted by your team members</p>
                  </div>
                </div>

                <div className="bg-white shadow rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expense</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {getTeamExpenses(currentUser.id).map(expense => {
                          const employee = users.find(u => u.id === expense.employeeId);
                          const convertedAmount = convertCurrency(expense.amount, expense.currency, selectedCompany?.currency || 'USD');

                          return (
                            <tr key={expense.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{expense.category}</div>
                                  <div className="text-sm text-gray-500">{expense.description}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <img className="h-8 w-8 rounded-full" src={employee?.avatar || `https://ui-avatars.com/api/?name=${employee?.name}&background=0D8ABC&color=fff`} alt="" />
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{employee?.name || 'Unknown'}</div>
                                    <div className="text-sm text-gray-500">{employee?.department || 'N/A'}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {expense.amount} {expense.currency} ({convertedAmount} {selectedCompany?.currency})
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  expense.status === 'approved' ? 'bg-green-100 text-green-800' :
                                  expense.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {expense.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.date}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                  onClick={() => {
                                    setSelectedExpense(expense);
                                    setCurrentView('expense-detail');
                                  }}
                                  className="text-indigo-600 hover:text-indigo-900"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );

  const ExpenseDetailView = () => {
    if (!selectedExpense) return null;

    const employee = users.find(u => u.id === selectedExpense.employeeId);
    const convertedAmount = convertCurrency(selectedExpense.amount, selectedExpense.currency, selectedCompany?.currency || 'USD');

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
          <div className="bg-white shadow rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Expense Details</h1>
                  <p className="text-gray-600 mt-1">View and manage this expense request.</p>
                </div>
                <button
                  onClick={() => setCurrentView(currentUser?.role === 'admin' ? 'admin-expenses' : currentUser?.role === 'manager' ? 'manager-team' : 'employee-expenses')}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </button>
              </div>
            </div>
            <div className="border-t border-gray-200">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Employee</dt>
                  <dd className="mt-1 text-sm text-gray-900 flex items-center">
                    <img className="h-8 w-8 rounded-full mr-2" src={employee?.avatar || `https://ui-avatars.com/api/?name=${employee?.name}&background=0D8ABC&color=fff`} alt="" />
                    {employee?.name || 'Unknown'}
                  </dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Category</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.category}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="mt-1 text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedExpense.status === 'approved' ? 'bg-green-100 text-green-800' :
                      selectedExpense.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedExpense.status}
                    </span>
                  </dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Amount</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.amount} {selectedExpense.currency}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Converted Amount</dt>
                  <dd className="mt-1 text-sm text-gray-900">{convertedAmount} {selectedCompany?.currency}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Date</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.date}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Merchant</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.merchant || 'N/A'}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Location</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.location || 'N/A'}</dd>
                </div>
                <div className="col-span-2 border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Description</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.description}</dd>
                </div>
                {selectedExpense.receiptUrl && (
                  <div className="col-span-2">
                    <dt className="text-sm font-medium text-gray-500">Receipt</dt>
                    <dd className="mt-1">
                      <img src={selectedExpense.receiptUrl} alt="Receipt" className="max-w-full h-auto rounded-lg border" />
                    </dd>
                  </div>
                )}
              </dl>

              {/* Approval History */}
              <div className="px-6 py-5 border-t border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Approval History</h2>
                <div className="space-y-4">
                  {selectedExpense.approvers.map((approver, index) => {
                    const approverUser = users.find(u => u.id === approver.userId);
                    return (
                      <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 mt-1">
                          <img className="h-8 w-8 rounded-full" src={approverUser?.avatar || `https://ui-avatars.com/api/?name=${approverUser?.name}&background=0D8ABC&color=fff`} alt="" />
                        </div>
                        <div className="ml-4 flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{approverUser?.name || 'Unknown'}</div>
                              <div className="text-sm text-gray-500 capitalize">{approverUser?.role || 'User'} • {approverUser?.department || ''}</div>
                            </div>
                            <div className="flex items-center">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                approver.status === 'approved' ? 'bg-green-100 text-green-800' :
                                approver.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {approver.status}
                              </span>
                            </div>
                          </div>
                          {approver.comment && (
                            <div className="mt-2 text-sm text-gray-700 bg-white p-3 rounded-lg border">
                              <strong>Comment:</strong> {approver.comment}
                            </div>
                          )}
                          {approver.timestamp && (
                            <div className="mt-1 text-xs text-gray-500">
                              {new Date(approver.timestamp).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              {currentUser?.role === 'manager' && selectedExpense.status === 'pending' && (
                <div className="px-6 py-5 border-t border-gray-200 flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to reject this expense?')) {
                        const comment = prompt('Enter your rejection comment (optional):');
                        updateExpenseStatus(selectedExpense.id, 'rejected', currentUser.id, comment || 'Rejected by manager');
                        setCurrentView('manager-pending');
                      }
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </button>
                  <button
                    onClick={() => {
                      const comment = prompt('Enter your approval comment (optional):');
                      updateExpenseStatus(selectedExpense.id, 'approved', currentUser.id, comment || 'Approved by manager');
                      setCurrentView('manager-pending');
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  };

  const ApproveExpenseView = () => {
    if (!selectedExpense) return null;

    const employee = users.find(u => u.id === selectedExpense.employeeId);
    const convertedAmount = convertCurrency(selectedExpense.amount, selectedExpense.currency, selectedCompany?.currency || 'USD');

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
          <div className="bg-white shadow rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Review Expense Request</h1>
                  <p className="text-gray-600 mt-1">Review and approve or reject this expense request.</p>
                </div>
                <button
                  onClick={() => setCurrentView('manager-pending')}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </button>
              </div>
            </div>
            <div className="border-t border-gray-200">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Employee</dt>
                  <dd className="mt-1 text-sm text-gray-900 flex items-center">
                    <img className="h-8 w-8 rounded-full mr-2" src={employee?.avatar || `https://ui-avatars.com/api/?name=${employee?.name}&background=0D8ABC&color=fff`} alt="" />
                    {employee?.name || 'Unknown'}
                  </dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Category</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.category}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="mt-1 text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedExpense.status === 'approved' ? 'bg-green-100 text-green-800' :
                      selectedExpense.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedExpense.status}
                    </span>
                  </dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Amount</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.amount} {selectedExpense.currency}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Converted Amount</dt>
                  <dd className="mt-1 text-sm text-gray-900">{convertedAmount} {selectedCompany?.currency}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Date</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.date}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Merchant</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.merchant || 'N/A'}</dd>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Location</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.location || 'N/A'}</dd>
                </div>
                <div className="col-span-2 border-b border-gray-200 pb-4">
                  <dt className="text-sm font-medium text-gray-500">Description</dt>
                  <dd className="mt-1 text-sm text-gray-900">{selectedExpense.description}</dd>
                </div>
                {selectedExpense.receiptUrl && (
                  <div className="col-span-2">
                    <dt className="text-sm font-medium text-gray-500">Receipt</dt>
                    <dd className="mt-1">
                      <img src={selectedExpense.receiptUrl} alt="Receipt" className="max-w-full h-auto rounded-lg border" />
                    </dd>
                  </div>
                )}
              </dl>

              {/* Approval Form */}
              <div className="px-6 py-5 border-t border-gray-200">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Approval Decision</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Comment (Optional)</label>
                    <textarea
                      id="comment"
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                      placeholder="Add any comments for this approval..."
                    />
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <AlertTriangle className="h-5 w-5 text-yellow-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-yellow-700">
                          <strong>Approval Rules:</strong> This expense requires {selectedExpense.approvers.length} approvers.
                          {selectedExpense.approvers.some(a => a.userId === 1) && " Admin can auto-approve."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to reject this expense?')) {
                        const comment = document.getElementById('comment').value;
                        updateExpenseStatus(selectedExpense.id, 'rejected', currentUser.id, comment || 'Rejected by manager');
                        setCurrentView('manager-pending');
                      }
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </button>
                  <button
                    onClick={() => {
                      const comment = document.getElementById('comment').value;
                      updateExpenseStatus(selectedExpense.id, 'approved', currentUser.id, comment || 'Approved by manager');
                      setCurrentView('manager-pending');
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  const Modal = () => {
    if (!showModal) return null;

    const handleSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);

      if (modalType === 'createUser') {
        const userData = {
          id: users.length + 1,
          name: formData.get('name'),
          email: formData.get('email'),
          password: formData.get('password'),
          role: formData.get('role'),
          managerId: formData.get('managerId') ? parseInt(formData.get('managerId')) : null,
          companyId: selectedCompany.id,
          phone: formData.get('phone') || '',
          department: formData.get('department') || '',
          createdAt: new Date().toISOString().split('T')[0],
          avatar: `https://ui-avatars.com/api/?name=${formData.get('name')}&background=0D8ABC&color=fff`
        };
        setUsers(prev => [...prev, userData]);
      } else if (modalType === 'editUser') {
        const updatedUser = {
          ...selectedUser,
          name: formData.get('name'),
          email: formData.get('email'),
          password: formData.get('password') || selectedUser.password,
          role: formData.get('role'),
          managerId: formData.get('managerId') ? parseInt(formData.get('managerId')) : null,
          phone: formData.get('phone') || selectedUser.phone,
          department: formData.get('department') || selectedUser.department
        };
        setUsers(prev => prev.map(u => u.id === selectedUser.id ? updatedUser : u));
      } else if (modalType === 'createRule') {
        const ruleData = {
          id: approvalRules.length + 1,
          companyId: selectedCompany.id,
          name: formData.get('name'),
          description: formData.get('description') || '',
          managerApprover: formData.get('managerApprover') === 'on',
          approvers: [],
          sequence: formData.get('sequence') === 'on',
          minApprovalPercentage: parseInt(formData.get('minApprovalPercentage')) || 0,
          specificApproverAutoApprove: formData.get('specificApproverAutoApprove') ? parseInt(formData.get('specificApproverAutoApprove')) : null,
          createdAt: new Date().toISOString().split('T')[0]
        };

        // Add approvers
        const approvers = [];
        const approverSelects = document.querySelectorAll('select[name^="approver"]');
        const requiredChecks = document.querySelectorAll('input[name^="required"]');

        approverSelects.forEach((select, index) => {
          const userId = parseInt(select.value);
          if (userId) {
            approvers.push({
              userId: userId,
              required: requiredChecks[index]?.checked || false,
              sequence: index + (ruleData.managerApprover ? 2 : 1)
            });
          }
        });

        ruleData.approvers = approvers;
        setApprovalRules(prev => [...prev, ruleData]);
      } else if (modalType === 'editRule') {
        const updatedRule = {
          ...selectedUser,
          name: formData.get('name'),
          description: formData.get('description') || selectedUser.description,
          managerApprover: formData.get('managerApprover') === 'on',
          sequence: formData.get('sequence') === 'on',
          minApprovalPercentage: parseInt(formData.get('minApprovalPercentage')) || 0,
          specificApproverAutoApprove: formData.get('specificApproverAutoApprove') ? parseInt(formData.get('specificApproverAutoApprove')) : null
        };

        // Update approvers
        const approvers = [];
        const approverSelects = document.querySelectorAll('select[name^="approver"]');
        const requiredChecks = document.querySelectorAll('input[name^="required"]');

        approverSelects.forEach((select, index) => {
          const userId = parseInt(select.value);
          if (userId) {
            approvers.push({
              userId: userId,
              required: requiredChecks[index]?.checked || false,
              sequence: index + (updatedRule.managerApprover ? 2 : 1)
            });
          }
        });

        updatedRule.approvers = approvers;
        setApprovalRules(prev => prev.map(r => r.id === selectedUser.id ? updatedRule : r));
      }

      setShowModal(false);
    };

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
          <div className="mt-3">
            <div className="text-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                {modalType === 'createUser' && 'Create New User'}
                {modalType === 'editUser' && 'Edit User'}
                {modalType === 'createRule' && 'Create Approval Rule'}
                {modalType === 'editRule' && 'Edit Approval Rule'}
              </h3>
            </div>
            <div className="mt-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {modalType.startsWith('create') || modalType.startsWith('edit') ? (
                  <>
                    {modalType.startsWith('create') && (
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                          <input
                            type="text"
                            name="name"
                            defaultValue={formData.name || ''}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            name="email"
                            defaultValue={formData.email || ''}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input
                          type="password"
                          name="password"
                          defaultValue={formData.password || ''}
                          required={modalType === 'createUser'}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          placeholder={modalType === 'createUser' ? 'Enter password' : 'Leave blank to keep current password'}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                        <select
                          name="role"
                          defaultValue={formData.role || 'employee'}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                        >
                          <option value="employee">Employee</option>
                          <option value="manager">Manager</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                        <input
                          type="text"
                          name="department"
                          defaultValue={formData.department || ''}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          placeholder="e.g., Engineering"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          defaultValue={formData.phone || ''}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    {formData.role !== 'admin' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Manager (Optional)</label>
                        <select
                          name="managerId"
                          defaultValue={formData.managerId || ''}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                        >
                          <option value="">No Manager</option>
                          {users.filter(u => u.role === 'manager' && u.companyId === selectedCompany?.id).map(user => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Rule Name</label>
                        <input
                          type="text"
                          name="name"
                          defaultValue={formData.name || ''}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <input
                          type="text"
                          name="description"
                          defaultValue={formData.description || ''}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                          placeholder="Brief description of this rule"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="text-sm font-medium text-blue-800 mb-3">Approval Configuration</h4>

                      <div className="space-y-3">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            name="managerApprover"
                            defaultChecked={formData.managerApprover || false}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                          />
                          <label className="ml-2 text-sm text-gray-700">
                            Manager as First Approver
                            <Info className="inline h-4 w-4 ml-1 text-gray-400" />
                          </label>
                        </div>

                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            name="sequence"
                            defaultChecked={formData.sequence || false}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                          />
                          <label className="ml-2 text-sm text-gray-700">
                            Sequential Approval
                            <Info className="inline h-4 w-4 ml-1 text-gray-400" />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Additional Approvers</label>
                      <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                            <select
                              name={`approver${i}`}
                              defaultValue={formData.approvers?.[i-1]?.userId || ''}
                              className="block flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                            >
                              <option value="">Select Approver</option>
                              {users.filter(u => u.companyId === selectedCompany?.id).map(user => (
                                <option key={user.id} value={user.id}>{user.name} ({user.role})</option>
                              ))}
                            </select>
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                name={`required${i}`}
                                defaultChecked={formData.approvers?.[i-1]?.required || false}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                              />
                              <span className="ml-2 text-sm text-gray-700">Required</span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Approval Percentage</label>
                        <input
                          type="number"
                          name="minApprovalPercentage"
                          defaultValue={formData.minApprovalPercentage || 0}
                          min="0"
                          max="100"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                        />
                        <p className="mt-1 text-xs text-gray-500">Set to 0 to disable percentage rule</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Specific Approver Auto-Approve</label>
                        <select
                          name="specificApproverAutoApprove"
                          defaultValue={formData.specificApproverAutoApprove || ''}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                        >
                          <option value="">None</option>
                          {users.filter(u => u.companyId === selectedCompany?.id).map(user => (
                            <option key={user.id} value={user.id}>{user.name} ({user.role})</option>
                          ))}
                        </select>
                        <p className="mt-1 text-xs text-gray-500">This approver can auto-approve any expense</p>
                      </div>
                    </div>
                  </>
                )}

                <div className="mt-5 sm:mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="inline-flex justify-center py-3 px-6 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render appropriate view based on currentView state
  switch (currentView) {
    case 'login':
      return <LoginView />;
    case 'signup':
      return <SignupView />;
    case 'admin-dashboard':
    case 'admin-users':
    case 'admin-rules':
    case 'admin-expenses':
      return <AdminDashboard />;
    case 'employee-dashboard':
    case 'employee-expenses':
    case 'employee-submit':
      return <EmployeeDashboard />;
    case 'manager-dashboard':
    case 'manager-pending':
    case 'manager-team':
      return <ManagerDashboard />;
    case 'expense-detail':
      return <ExpenseDetailView />;
    case 'approve-expense':
      return <ApproveExpenseView />;
    default:
      return <LoginView />;
  }
};

export default App;
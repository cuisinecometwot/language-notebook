// Language configuration
const LANGUAGES = {
    en: { name: 'tiếng Anh', flag: '🇺🇸' },
    ja: { name: 'tiếng Nhật', flag: '🇯🇵' },
    ko: { name: 'tiếng Hàn', flag: '🇰🇷' },
    zh: { name: 'tiếng Trung', flag: '🇨🇳' }
};

// App state
let currentLanguage = 'en';
let vocabulary = [];
let grammar = [];
let searchQuery = '';
let currentPageNumber = 1;
let itemsPerPage = 4;
let selectedItem = null;
let allItems = []; // Combined vocabulary and grammar items

// Initialize app
function init() {
    loadData();
    setupEventListeners();
    updateAllItems();
    renderPages();
    updateLanguageDisplay();
    
    // Open notebook after a short delay
    setTimeout(() => {
        openNotebook();
    }, 1000);
}

// Setup event listeners
function setupEventListeners() {
    // Language selector
    document.querySelectorAll('.flag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            if (lang !== currentLanguage) {
                switchLanguage(lang);
            }
        });
    });
    
    // Notebook cover
    const notebookCover = document.querySelector('.notebook-cover');
    if (notebookCover) {
        notebookCover.addEventListener('click', openNotebook);
    }
    
    // Page navigation (for pagination)
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => navigatePageNumber('prev'));
    }
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => navigatePageNumber('next'));
    }
    
    // Search functionality
    const searchInput1 = document.getElementById('searchInput1');
    const searchInput2 = document.getElementById('searchInput2');
    
    if (searchInput1) {
        searchInput1.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase();
            currentPageNumber = 1;
            renderPages();
        });
    }
    
    if (searchInput2) {
        searchInput2.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase();
            currentPageNumber = 1;
            renderPages();
        });
    }
    
    // Modal events
    setupModalEvents();
    
    // Touch/swipe support for mobile
    setupTouchEvents();
}

// Notebook functions
function openNotebook() {
    const cover = document.querySelector('.notebook-cover');
    if (cover) {
        cover.classList.add('open');
    }
}

// Pagination navigation
function navigatePageNumber(direction) {
    const filteredItems = filterAllItems(allItems, searchQuery);
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    
    if (direction === 'next' && currentPageNumber < totalPages) {
        currentPageNumber++;
    } else if (direction === 'prev' && currentPageNumber > 1) {
        currentPageNumber--;
    }
    
    // Re-render current page
    renderPages();
    
    updatePaginationButtons();
}

function updatePaginationButtons() {
    const filteredItems = filterAllItems(allItems, searchQuery);
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    // Show pagination buttons
    if (prevBtn) {
        prevBtn.style.display = 'flex';
        prevBtn.disabled = currentPageNumber <= 1;
        prevBtn.style.opacity = currentPageNumber <= 1 ? '0.5' : '1';
    }
    
    if (nextBtn) {
        nextBtn.style.display = 'flex';
        nextBtn.disabled = currentPageNumber >= totalPages;
        nextBtn.style.opacity = currentPageNumber >= totalPages ? '0.5' : '1';
    }
}

// Language switching
function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Update UI
    document.querySelectorAll('.flag-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    updateLanguageDisplay();
    renderPages();
    saveData();
    updateNotebookCoverColor();
}

function updateLanguageDisplay() {
    const currentLangSpan = document.getElementById('currentLang');
    const currentLangGrammarSpan = document.getElementById('currentLangGrammar');
    
    if (currentLangSpan) {
        currentLangSpan.textContent = LANGUAGES[currentLanguage].name;
    }
    if (currentLangGrammarSpan) {
        currentLangGrammarSpan.textContent = LANGUAGES[currentLanguage].name;
    }
}

function updateNotebookCoverColor() {
    const cover = document.querySelector('.notebook-cover');
    if (cover) {
        const colors = {
            en: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            ja: 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)',
            ko: 'linear-gradient(135deg, #3182ce 0%, #2c5282 100%)',
            zh: 'linear-gradient(135deg, #dd6b20 0%, #c05621 100%)'
        };
        cover.style.background = colors[currentLanguage] || colors.en;
    }
}

// Search functions
function filterItems(items, query) {
    if (!query) return items;
    
    return items.filter(item => {
        if (item.vietnamese && item.vietnamese.toLowerCase().includes(query)) return true;
        if (item.translations && Object.values(item.translations).some(trans => 
            trans.toLowerCase().includes(query))) return true;
        if (item.title && item.title.toLowerCase().includes(query)) return true;
        if (item.patterns && Object.values(item.patterns).some(pattern => 
            pattern.toLowerCase().includes(query))) return true;
        if (item.examples && Object.values(item.examples).some(example => 
            (Array.isArray(example) ? example.join(' ') : example).toLowerCase().includes(query))) return true;
        return false;
    });
}

// Update all items (combine vocabulary and grammar without page break)
function updateAllItems() {
    allItems = [];
    
    // Add vocabulary items
    vocabulary.forEach(item => {
        allItems.push({
            ...item,
            type: 'vocabulary',
            displayTitle: item.vietnamese // Use Vietnamese title for sorting
        });
    });
    
    // Add grammar items
    grammar.forEach(item => {
        allItems.push({
            ...item,
            type: 'grammar',
            displayTitle: item.title // Use grammar title for sorting
        });
    });
    
    // Sort all items alphabetically by display title
    allItems.sort((a, b) => a.displayTitle.localeCompare(b.displayTitle, 'vi'));
}

// Render pages
function renderPages() {
    const filteredItems = filterAllItems(allItems, searchQuery);
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    
    // Calculate items for current page pair
    const startIndex = (currentPageNumber - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const itemsToShow = filteredItems.slice(startIndex, endIndex);
    
    // Split items evenly between left and right pages
    const midPoint = Math.ceil(itemsToShow.length / 2);
    const leftItems = itemsToShow.slice(0, midPoint);
    const rightItems = itemsToShow.slice(midPoint);
    
    // Render left page
    renderPage(1, leftItems);
    
    // Render right page
    renderPage(2, rightItems);
    
    updatePaginationButtons();
}

// Render individual page
function renderPage(pageNumber, items) {
    const container = document.getElementById(`itemsList${pageNumber}`);
    const titleElement = document.getElementById(`page${pageNumber}Title`);
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book-open"></i>
                <p>${searchQuery ? 'Không tìm thấy nội dung nào phù hợp' : 'Chưa có nội dung nào.'}</p>
            </div>
        `;
        titleElement.innerHTML = '<i class="fas fa-book-open"></i> Trống';
        return;
    }
    
    // Set common title for both pages
    titleElement.innerHTML = '<i class="fas fa-book-open"></i> Nội Dung Học Tập';
    
    items.forEach(item => {
        const itemElement = createItemElement(item);
        container.appendChild(itemElement);
    });
}

// Create item element
function createItemElement(item) {
    const itemElement = document.createElement('div');
    itemElement.className = item.type === 'vocabulary' ? 'vocabulary-item' : 'grammar-item';
    
    if (item.type === 'vocabulary') {
        const translation = item.translations[currentLanguage] || 'Chưa có';
        const example = item.examples[currentLanguage] || '';
        
        itemElement.innerHTML = `
            <div class="item-header">
                <div class="item-main">
                    <h3 class="item-title">${item.vietnamese}</h3>
                    <p class="item-translation">${translation}</p>
                </div>
                <div class="item-actions">
                    <button class="action-btn edit-btn" onclick="editVocabulary(${item.id})" title="Sửa">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteVocabulary(${item.id})" title="Xóa">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            ${example ? `<div class="item-example">${example}</div>` : ''}
        `;
    } else {
        const pattern = item.patterns[currentLanguage] || 'Chưa có';
        const examples = item.examples[currentLanguage] || [];
        
        itemElement.innerHTML = `
            <div class="item-header">
                <div class="item-main">
                    <h3 class="item-title">${item.title}</h3>
                    <p class="item-pattern">${pattern}</p>
                </div>
                <div class="item-actions">
                    <button class="action-btn edit-btn" onclick="editGrammar(${item.id})" title="Sửa">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteGrammar(${item.id})" title="Xóa">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            ${examples.length > 0 ? `<div class="item-examples">${examples.slice(0, 2).join('<br>')}${examples.length > 2 ? '...' : ''}</div>` : ''}
        `;
    }
    
    return itemElement;
}

// Filter all items
function filterAllItems(items, query) {
    if (!query) return items;
    
    return items.filter(item => {
        if (item.type === 'vocabulary') {
            if (item.vietnamese && item.vietnamese.toLowerCase().includes(query)) return true;
            if (item.translations && Object.values(item.translations).some(trans => 
                trans.toLowerCase().includes(query))) return true;
            if (item.examples && Object.values(item.examples).some(example => 
                example.toLowerCase().includes(query))) return true;
        } else {
            if (item.title && item.title.toLowerCase().includes(query)) return true;
            if (item.patterns && Object.values(item.patterns).some(pattern => 
                pattern.toLowerCase().includes(query))) return true;
            if (item.examples && Object.values(item.examples).some(example => 
                (Array.isArray(example) ? example.join(' ') : example).toLowerCase().includes(query))) return true;
        }
        return false;
    });
}

// Vocabulary functions
function addVocabulary() {
    const vietnameseWord = document.getElementById('vietnameseWord').value.trim();
    const foreignWord = document.getElementById('foreignWord').value.trim();
    const exampleSentence = document.getElementById('exampleSentence').value.trim();
    
    if (!vietnameseWord || !foreignWord) {
        alert('Vui lòng điền đầy đủ thông tin!');
        return;
    }
    
    const editId = document.getElementById('vocabEditId').value;
    
    if (editId) {
        // Edit existing vocabulary
        const index = vocabulary.findIndex(v => v.id == editId);
        if (index !== -1) {
            vocabulary[index].vietnamese = vietnameseWord;
            vocabulary[index].translations[currentLanguage] = foreignWord;
            if (exampleSentence) {
                vocabulary[index].examples[currentLanguage] = exampleSentence;
            }
        }
    } else {
        // Add new vocabulary
        const newVocab = {
            id: Date.now(),
            vietnamese: vietnameseWord,
            translations: { [currentLanguage]: foreignWord },
            examples: exampleSentence ? { [currentLanguage]: exampleSentence } : {},
            createdAt: new Date().toISOString()
        };
        vocabulary.push(newVocab);
    }
    
    saveData();
    updateAllItems();
    renderPages();
    closeModal(document.getElementById('vocabularyModal'));
    document.getElementById('vocabularyForm').reset();
    document.getElementById('vocabEditId').value = '';
}

function deleteVocabulary(id) {
    if (confirm('Bạn có chắc muốn xóa từ vựng này?')) {
        vocabulary = vocabulary.filter(v => v.id !== id);
        saveData();
        updateAllItems();
        renderPages();
    }
}

// Grammar functions
function addGrammar() {
    const title = document.getElementById('grammarTitle').value.trim();
    const pattern = document.getElementById('grammarPattern').value.trim();
    const examples = document.getElementById('grammarExamples').value.trim();
    
    if (!title || !pattern) {
        alert('Vui lòng điền đầy đủ thông tin!');
        return;
    }
    
    const editId = document.getElementById('grammarEditId').value;
    
    if (editId) {
        // Edit existing grammar
        const index = grammar.findIndex(g => g.id == editId);
        if (index !== -1) {
            grammar[index].title = title;
            grammar[index].patterns[currentLanguage] = pattern;
            if (examples) {
                grammar[index].examples[currentLanguage] = examples.split('\n').filter(ex => ex.trim());
            }
        }
    } else {
        // Add new grammar
        const newGrammar = {
            id: Date.now(),
            title: title,
            patterns: { [currentLanguage]: pattern },
            examples: examples ? { [currentLanguage]: examples.split('\n').filter(ex => ex.trim()) } : {},
            createdAt: new Date().toISOString()
        };
        grammar.push(newGrammar);
    }
    
    saveData();
    updateAllItems();
    renderPages();
    closeModal(document.getElementById('grammarModal'));
    document.getElementById('grammarForm').reset();
    document.getElementById('grammarEditId').value = '';
}

function deleteGrammar(id) {
    if (confirm('Bạn có chắc muốn xóa ngữ pháp này?')) {
        grammar = grammar.filter(g => g.id !== id);
        saveData();
        updateAllItems();
        renderPages();
    }
}

// Edit functions
function editVocabulary(id) {
    const item = vocabulary.find(v => v.id == id);
    if (item) {
        document.getElementById('vietnameseWord').value = item.vietnamese;
        document.getElementById('foreignWord').value = item.translations[currentLanguage] || '';
        document.getElementById('exampleSentence').value = item.examples && item.examples[currentLanguage] || '';
        document.getElementById('vocabEditId').value = id; // Set edit ID
        openModal(document.getElementById('vocabularyModal'));
    }
}

function editVocabularyLanguages(id) {
    const item = vocabulary.find(v => v.id == id);
    if (item) {
        document.getElementById('editItemId').value = id;
        document.getElementById('editItemType').value = 'vocabulary';
        document.getElementById('editVietnamese').value = item.vietnamese;
        
        const languagesGrid = document.getElementById('languagesGrid');
        languagesGrid.innerHTML = Object.keys(LANGUAGES).map(lang => `
            <div class="language-input">
                <label>${LANGUAGES[lang].flag} ${LANGUAGES[lang].name}:</label>
                <input type="text" name="translation_${lang}" value="${item.translations[lang] || ''}" placeholder="Nhập bản dịch...">
                <textarea name="example_${lang}" placeholder="Nhập câu mẫu..." rows="2">${item.examples && item.examples[lang] || ''}</textarea>
            </div>
        `).join('');
        
        openModal(document.getElementById('editLanguagesModal'));
    }
}

function editGrammar(id) {
    const item = grammar.find(g => g.id == id);
    if (item) {
        document.getElementById('grammarTitle').value = item.title;
        document.getElementById('grammarPattern').value = item.patterns && item.patterns[currentLanguage] || '';
        document.getElementById('grammarExamples').value = item.examples && item.examples[currentLanguage] ? item.examples[currentLanguage].join('\n') : '';
        document.getElementById('grammarEditId').value = id; // Set edit ID
        openModal(document.getElementById('grammarModal'));
    }
}

function editGrammarLanguages(id) {
    const item = grammar.find(g => g.id == id);
    if (item) {
        document.getElementById('editItemId').value = id;
        document.getElementById('editItemType').value = 'grammar';
        document.getElementById('editVietnamese').value = item.title;
        
        const languagesGrid = document.getElementById('languagesGrid');
        languagesGrid.innerHTML = Object.keys(LANGUAGES).map(lang => `
            <div class="language-input">
                <label>${LANGUAGES[lang].flag} ${LANGUAGES[lang].name}:</label>
                <textarea name="pattern_${lang}" placeholder="Nhập mẫu câu..." rows="2">${item.patterns && item.patterns[lang] || ''}</textarea>
                <textarea name="examples_${lang}" placeholder="Nhập các câu mẫu..." rows="4">${item.examples && item.examples[lang] ? item.examples[lang].join('\n') : ''}</textarea>
            </div>
        `).join('');
        
        openModal(document.getElementById('editLanguagesModal'));
    }
}

// Modal functions
function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function setupModalEvents() {
    // Vocabulary modal - use correct button IDs from HTML
    const addBtn1 = document.getElementById('addBtn1');
    const addBtn2 = document.getElementById('addBtn2');
    const closeVocabModal = document.getElementById('closeVocabModal');
    const cancelVocabBtn = document.getElementById('cancelVocabBtn');
    const vocabularyForm = document.getElementById('vocabularyForm');
    
    if (addBtn1) {
        addBtn1.addEventListener('click', () => {
            openModal(document.getElementById('vocabularyModal'));
        });
    }
    
    if (addBtn2) {
        addBtn2.addEventListener('click', () => {
            openModal(document.getElementById('vocabularyModal'));
        });
    }
    
    // Grammar modal buttons
    const addGrammarBtn1 = document.getElementById('addGrammarBtn1');
    const addGrammarBtn2 = document.getElementById('addGrammarBtn2');
    
    if (addGrammarBtn1) {
        addGrammarBtn1.addEventListener('click', () => {
            openModal(document.getElementById('grammarModal'));
        });
    }
    
    if (addGrammarBtn2) {
        addGrammarBtn2.addEventListener('click', () => {
            openModal(document.getElementById('grammarModal'));
        });
    }
    
    if (closeVocabModal) {
        closeVocabModal.addEventListener('click', () => {
            closeModal(document.getElementById('vocabularyModal'));
        });
    }
    
    if (cancelVocabBtn) {
        cancelVocabBtn.addEventListener('click', () => {
            closeModal(document.getElementById('vocabularyModal'));
        });
    }
    
    if (vocabularyForm) {
        vocabularyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addVocabulary();
        });
    }
    
    // Grammar modal - use correct button IDs from HTML
    const closeGrammarModal = document.getElementById('closeGrammarModal');
    const cancelGrammarBtn = document.getElementById('cancelGrammarBtn');
    const grammarForm = document.getElementById('grammarForm');
    
    if (closeGrammarModal) {
        closeGrammarModal.addEventListener('click', () => {
            closeModal(document.getElementById('grammarModal'));
        });
    }
    
    if (cancelGrammarBtn) {
        cancelGrammarBtn.addEventListener('click', () => {
            closeModal(document.getElementById('grammarModal'));
        });
    }
    
    if (grammarForm) {
        grammarForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addGrammar();
        });
    }
    
    // Edit Languages modal
    const closeEditLanguagesModal = document.getElementById('closeEditLanguagesModal');
    const cancelEditLanguagesBtn = document.getElementById('cancelEditLanguagesBtn');
    const editLanguagesForm = document.getElementById('editLanguagesForm');
    
    if (closeEditLanguagesModal) {
        closeEditLanguagesModal.addEventListener('click', () => {
            closeModal(document.getElementById('editLanguagesModal'));
        });
    }
    
    if (cancelEditLanguagesBtn) {
        cancelEditLanguagesBtn.addEventListener('click', () => {
            closeModal(document.getElementById('editLanguagesModal'));
        });
    }
    
    if (editLanguagesForm) {
        editLanguagesForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveEditLanguages();
        });
    }
    
    // Backup functionality
    const exportBtn = document.getElementById('exportBtn');
    const importBtn = document.getElementById('importBtn');
    const importFile = document.getElementById('importFile');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportData);
    }
    
    if (importBtn) {
        importBtn.addEventListener('click', () => {
            importFile.click();
        });
    }
    
    if (importFile) {
        importFile.addEventListener('change', importData);
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display === 'block') {
                    closeModal(modal);
                }
            });
        }
    });
}

// Backup functions
function exportData() {
    console.log('Exporting data...');
    const data = {
        vocabulary: vocabulary,
        grammar: grammar,
        currentLanguage: currentLanguage,
        lastUpdated: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `language-notebook-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('Export completed');
}

function importData(event) {
    console.log('Importing data...');
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.vocabulary && Array.isArray(data.vocabulary)) {
                vocabulary = data.vocabulary;
            }
            if (data.grammar && Array.isArray(data.grammar)) {
                grammar = data.grammar;
            }
            if (data.currentLanguage && LANGUAGES[data.currentLanguage]) {
                currentLanguage = data.currentLanguage;
            }
            
            saveData();
            updateAllItems();
            renderPages();
            updateLanguageDisplay();
            updateNotebookCoverColor();
            
            alert('Dữ liệu đã được nhập thành công!');
            console.log('Import completed');
        } catch (error) {
            alert('Lỗi khi nhập dữ liệu. Vui lòng kiểm tra file JSON.');
            console.error('Import error:', error);
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
}

function saveEditLanguages() {
    const itemId = document.getElementById('editItemId').value;
    const itemType = document.getElementById('editItemType').value;
    
    if (itemType === 'vocabulary') {
        const item = vocabulary.find(v => v.id == itemId);
        if (item) {
            Object.keys(LANGUAGES).forEach(lang => {
                const translationInput = document.querySelector(`input[name="translation_${lang}"]`);
                const exampleInput = document.querySelector(`textarea[name="example_${lang}"]`);
                
                if (translationInput && translationInput.value.trim()) {
                    item.translations[lang] = translationInput.value.trim();
                }
                if (exampleInput && exampleInput.value.trim()) {
                    item.examples[lang] = exampleInput.value.trim();
                }
            });
        }
    } else if (itemType === 'grammar') {
        const item = grammar.find(g => g.id == itemId);
        if (item) {
            Object.keys(LANGUAGES).forEach(lang => {
                const patternInput = document.querySelector(`textarea[name="pattern_${lang}"]`);
                const examplesInput = document.querySelector(`textarea[name="examples_${lang}"]`);
                
                if (patternInput && patternInput.value.trim()) {
                    item.patterns[lang] = patternInput.value.trim();
                }
                if (examplesInput && examplesInput.value.trim()) {
                    item.examples[lang] = examplesInput.value.trim().split('\n').filter(ex => ex.trim());
                }
            });
        }
    }
    
    saveData();
    updateAllItems();
    renderPages();
    closeModal(document.getElementById('editLanguagesModal'));
}

// Touch/swipe support for mobile
function setupTouchEvents() {
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        if (!startX || !startY) return;
        
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                navigatePageNumber('next');
            } else {
                navigatePageNumber('prev');
            }
        }
        
        startX = 0;
        startY = 0;
    });
}

// Data persistence
function saveData() {
    const data = {
        vocabulary: vocabulary,
        grammar: grammar,
        currentLanguage: currentLanguage,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('languageNotebook', JSON.stringify(data));
}

function loadData() {
    const saved = localStorage.getItem('languageNotebook');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            vocabulary = data.vocabulary || [];
            grammar = data.grammar || [];
            currentLanguage = data.currentLanguage || 'en';
        } catch (error) {
            console.error('Error loading data:', error);
            vocabulary = [];
            grammar = [];
            currentLanguage = 'en';
        }
    } else {
        // Load demo data if no saved data exists
        loadDemoData();
    }
}

function loadDemoData() {
    // Sample vocabulary data
    vocabulary = [
        {
            id: 1704067200000,
            vietnamese: "Xin chào",
            translations: {
                en: "Hello",
                ja: "こんにちは",
                ko: "안녕하세요",
                zh: "你好"
            },
            examples: {
                en: "Hello, how are you? - Xin chào, bạn khỏe không?",
                ja: "こんにちは、お元気ですか？ - Xin chào, bạn khỏe không?",
                ko: "안녕하세요, 어떻게 지내세요? - Xin chào, bạn khỏe không?",
                zh: "你好，你好吗？ - Xin chào, bạn khỏe không?"
            },
            createdAt: "2024-01-01T00:00:00.000Z"
        },
        {
            id: 1704067260000,
            vietnamese: "Cảm ơn",
            translations: {
                en: "Thank you",
                ja: "ありがとう",
                ko: "감사합니다",
                zh: "谢谢"
            },
            examples: {
                en: "Thank you for your help. - Cảm ơn bạn đã giúp đỡ.",
                ja: "助けてくれてありがとう。 - Cảm ơn bạn đã giúp đỡ.",
                ko: "도와주셔서 감사합니다. - Cảm ơn bạn đã giúp đỡ.",
                zh: "谢谢你的帮助。 - Cảm ơn bạn đã giúp đỡ."
            },
            createdAt: "2024-01-01T00:01:00.000Z"
        },
        {
            id: 1704067320000,
            vietnamese: "Tôi yêu bạn",
            translations: {
                en: "I love you",
                ja: "愛してる",
                ko: "사랑해요",
                zh: "我爱你"
            },
            examples: {
                en: "I love you very much. - Tôi yêu bạn rất nhiều.",
                ja: "あなたをとても愛しています。 - Tôi yêu bạn rất nhiều.",
                ko: "당신을 정말 사랑해요. - Tôi yêu bạn rất nhiều.",
                zh: "我非常爱你。 - Tôi yêu bạn rất nhiều."
            },
            createdAt: "2024-01-01T00:02:00.000Z"
        },
        {
            id: 1704067380000,
            vietnamese: "Học tập",
            translations: {
                en: "Study",
                ja: "勉強",
                ko: "공부",
                zh: "学习"
            },
            examples: {
                en: "I like to study foreign languages. - Tôi thích học ngoại ngữ.",
                ja: "外国語を勉強するのが好きです。 - Tôi thích học ngoại ngữ.",
                ko: "외국어 공부하는 것을 좋아합니다. - Tôi thích học ngoại ngữ.",
                zh: "我喜欢学习外语。 - Tôi thích học ngoại ngữ."
            },
            createdAt: "2024-01-01T00:03:00.000Z"
        },
        {
            id: 1704067440000,
            vietnamese: "Thức ăn",
            translations: {
                en: "Food",
                ja: "食べ物",
                ko: "음식",
                zh: "食物"
            },
            examples: {
                en: "Vietnamese food is very delicious. - Thức ăn Việt Nam rất ngon.",
                ja: "ベトナム料理はとてもおいしいです。 - Thức ăn Việt Nam rất ngon.",
                ko: "베트남 음식은 정말 맛있습니다. - Thức ăn Việt Nam rất ngon.",
                zh: "越南菜很好吃。 - Thức ăn Việt Nam rất ngon."
            },
            createdAt: "2024-01-01T00:04:00.000Z"
        },
        {
            id: 1704067500000,
            vietnamese: "Gia đình",
            translations: {
                en: "Family",
                ja: "家族",
                ko: "가족",
                zh: "家庭"
            },
            examples: {
                en: "I love my family. - Tôi yêu gia đình tôi.",
                ja: "私は家族を愛しています。 - Tôi yêu gia đình tôi.",
                ko: "저는 가족을 사랑합니다. - Tôi yêu gia đình tôi.",
                zh: "我爱我的家庭。 - Tôi yêu gia đình tôi."
            },
            createdAt: "2024-01-01T00:05:00.000Z"
        }
    ];

    // Sample grammar data
    grammar = [
        {
            id: 1704067560000,
            title: "Thì hiện tại đơn",
            patterns: {
                en: "Subject + Verb (s/es) + Object",
                ja: "主語 + 動詞 + 目的語",
                ko: "주어 + 동사 + 목적어",
                zh: "主语 + 动词 + 宾语"
            },
            examples: {
                en: [
                    "I go to school every day. - Tôi đi học mỗi ngày.",
                    "She works in a hospital. - Cô ấy làm việc ở bệnh viện.",
                    "They live in Hanoi. - Họ sống ở Hà Nội."
                ],
                ja: [
                    "私は毎日学校に行きます。 - Tôi đi học mỗi ngày.",
                    "彼女は病院で働いています。 - Cô ấy làm việc ở bệnh viện.",
                    "彼らはハノイに住んでいます。 - Họ sống ở Hà Nội."
                ],
                ko: [
                    "나는 매일 학교에 갑니다. - Tôi đi học mỗi ngày.",
                    "그녀는 병원에서 일합니다. - Cô ấy làm việc ở bệnh viện.",
                    "그들은 하노이에 살고 있습니다. - Họ sống ở Hà Nội."
                ],
                zh: [
                    "我每天去学校。 - Tôi đi học mỗi ngày.",
                    "她在医院工作。 - Cô ấy làm việc ở bệnh viện.",
                    "他们住在河内。 - Họ sống ở Hà Nội."
                ]
            },
            createdAt: "2024-01-01T00:06:00.000Z"
        },
        {
            id: 1704067620000,
            title: "Thì quá khứ đơn",
            patterns: {
                en: "Subject + Verb (past tense) + Object",
                ja: "主語 + 動詞（過去形）+ 目的語",
                ko: "주어 + 동사（과거형）+ 목적어",
                zh: "主语 + 动词（过去式）+ 宾语"
            },
            examples: {
                en: [
                    "I went to school yesterday. - Tôi đã đi học hôm qua.",
                    "She worked in a hospital. - Cô ấy đã làm việc ở bệnh viện.",
                    "They lived in Hanoi. - Họ đã sống ở Hà Nội."
                ],
                ja: [
                    "私は昨日学校に行きました。 - Tôi đã đi học hôm qua.",
                    "彼女は病院で働いていました。 - Cô ấy đã làm việc ở bệnh viện.",
                    "彼らはハノイに住んでいました。 - Họ đã sống ở Hà Nội."
                ],
                ko: [
                    "나는 어제 학교에 갔습니다. - Tôi đã đi học hôm qua.",
                    "그녀는 병원에서 일했습니다. - Cô ấy đã làm việc ở bệnh viện.",
                    "그들은 하노이에 살고 있었습니다. - Họ đã sống ở Hà Nội."
                ],
                zh: [
                    "我昨天去了学校。 - Tôi đã đi học hôm qua.",
                    "她在医院工作过。 - Cô ấy đã làm việc ở bệnh viện.",
                    "他们住在河内。 - Họ đã sống ở Hà Nội."
                ]
            },
            createdAt: "2024-01-01T00:07:00.000Z"
        }
    ];

    currentLanguage = 'en';
    saveData();
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init); 
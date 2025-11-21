document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const helpInput = document.getElementById('help-input');
    const resultsArea = document.getElementById('results-area');

    // Mock Data for Demonstration
    const mockDatabase = [
        {
            keywords: ['停车', 'parking', '车费', 'myparking'],
            title: '如何支付停车费',
            description: '教您使用手机App支付停车费，简单几步就搞定。',
            videoUrl: '#'
        },
        {
            keywords: ['水费', '电费', '账单', 'bill', 'tnb', 'syabas'],
            title: '如何网上交水电费',
            description: '不用排队，在家就能交水电费。',
            videoUrl: '#'
        },
        {
            keywords: ['touch', 'tng', 'reload', '充值'],
            title: 'Touch \'n Go 充值教学',
            description: '帮您的电子钱包充值，过路费没烦恼。',
            videoUrl: '#'
        },
        {
            keywords: ['grab', '打车', '叫车'],
            title: '如何使用 Grab 叫车',
            description: '出门不用愁，教您怎么叫车。',
            videoUrl: '#'
        }
    ];

    function performSearch() {
        const query = helpInput.value.toLowerCase().trim();
        
        if (!query) {
            resultsArea.innerHTML = `
                <div class="placeholder-message">
                    <p style="color: red;">请先输入您的问题哦！</p>
                </div>
            `;
            return;
        }

        const results = mockDatabase.filter(item => 
            item.keywords.some(keyword => query.includes(keyword))
        );

        displayResults(results);
    }

    function displayResults(results) {
        resultsArea.innerHTML = '';

        if (results.length === 0) {
            resultsArea.innerHTML = `
                <div class="placeholder-message">
                    <p>哎呀，没找到相关的视频。</p>
                    <p>您可以试着换个词，比如“停车”或“水电费”。</p>
                </div>
            `;
            return;
        }

        results.forEach(item => {
            const card = document.createElement('div');
            card.className = 'result-card';
            
            card.innerHTML = `
                <h3 class="result-title">${item.title}</h3>
                <p class="result-desc">${item.description}</p>
                <a href="${item.videoUrl}" class="watch-btn" onclick="alert('这里会播放视频：${item.title}')">
                    ▶ 点击观看视频
                </a>
            `;
            resultsArea.appendChild(card);
        });
    }

    // Event Listeners
    searchBtn.addEventListener('click', performSearch);

    helpInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});

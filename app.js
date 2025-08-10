// WorldShards Farm Tracker Application
class WorldShardsTracker {
    constructor() {
        this.sessions = [];
        this.charts = {};
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                home: "Accueil",
                analysis: "Comparaison",
                prediction: "Prédiction",
                addSession: "Ajouter une session",
                playerName: "Nom du joueur",
                mapSize: "Taille de la map",
                luck: "Luck",
                charges: "Charges utilisées",
                tokens: "Tokens obtenus",
                statistics: "Statistiques",
                totalSessions: "Total Sessions",
                totalCharges: "Total Charges",
                totalTokens: "Total Tokens",
                averageLuck: "Luck Moyenne",
                tokensPerCharge: "Tokens par Charge",
                luckRange: "Min - Max Luck",
                sessionHistory: "Historique des sessions",
                filterByPlayer: "Filtrer par joueur",
                allPlayers: "Tous les joueurs",
                exportCSV: "Exporter CSV",
                delete: "Supprimer",
                sessionAdded: "Session ajoutée avec succès !",
                sessionDeleted: "Session supprimée !",
                comparisonBySize: "Comparaison par Taille",
                luckDistribution: "Distribution de la Luck",
                chargesAnalysis: "Analyse des Charges",
                predictions: "Prédictions",
                predictedTokens: "Tokens Prédits",
                recommendations: "Recommandations",
                mapSizes: {
                    "Petite": "Petite",
                    "Moyenne": "Moyenne", 
                    "Grande": "Grande",
                    "Très Grande": "Très Grande"
                }
            },
            en: {
                home: "Home",
                analysis: "Analysis",
                prediction: "Prediction",
                addSession: "Add Session",
                playerName: "Player Name",
                mapSize: "Map Size",
                luck: "Luck",
                charges: "Charges Used",
                tokens: "Tokens Obtained",
                statistics: "Statistics",
                totalSessions: "Total Sessions",
                totalCharges: "Total Charges",
                totalTokens: "Total Tokens",
                averageLuck: "Average Luck",
                tokensPerCharge: "Tokens per Charge",
                luckRange: "Min - Max Luck",
                sessionHistory: "Session History",
                filterByPlayer: "Filter by player",
                allPlayers: "All Players",
                exportCSV: "Export CSV",
                delete: "Delete",
                sessionAdded: "Session added successfully!",
                sessionDeleted: "Session deleted!",
                comparisonBySize: "Comparison by Size",
                luckDistribution: "Luck Distribution",
                chargesAnalysis: "Charges Analysis",
                predictions: "Predictions",
                predictedTokens: "Predicted Tokens",
                recommendations: "Recommendations",
                mapSizes: {
                    "Petite": "Small",
                    "Moyenne": "Medium",
                    "Grande": "Large",
                    "Très Grande": "Very Large"
                }
            }
        };
        this.isInitialized = false;
    }

    init() {
        // Use a more reliable DOM ready check
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeApp());
        } else {
            this.initializeApp();
        }
    }

    initializeApp() {
        if (this.isInitialized) return;
        
        console.log('Initializing WorldShards Tracker...');
        
        try {
            this.loadSessions();
            this.initializeSampleData();
            this.detectLanguage();
            this.updateStatistics();
            this.updateHistory();
            this.updatePlayerFilters();
            this.setupEventListeners();
            this.updateLanguage();
            
            // Initialize charts after DOM is fully ready
            setTimeout(() => {
                this.setupCharts();
            }, 500);
            
            this.isInitialized = true;
            console.log('WorldShards Tracker initialized successfully');
            
        } catch (error) {
            console.error('Error initializing app:', error);
        }
    }

    initializeSampleData() {
        if (this.sessions.length === 0) {
            const sampleSessions = [
                {id: 1, date: "2025-01-10T20:30:00", player: "PlayerOne", mapSize: "Grande", luck: 75, charges: 15, tokens: 45},
                {id: 2, date: "2025-01-10T20:35:00", player: "PlayerTwo", mapSize: "Petite", luck: 50, charges: 10, tokens: 25},
                {id: 3, date: "2025-01-10T20:40:00", player: "PlayerThree", mapSize: "Moyenne", luck: 100, charges: 20, tokens: 60},
                {id: 4, date: "2025-01-09T19:15:00", player: "PlayerOne", mapSize: "Très Grande", luck: 120, charges: 25, tokens: 80},
                {id: 5, date: "2025-01-09T19:30:00", player: "PlayerTwo", mapSize: "Moyenne", luck: 65, charges: 12, tokens: 35}
            ];
            this.sessions = sampleSessions;
            this.saveSessions();
        }
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Tab navigation - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-tab')) {
                e.preventDefault();
                const tabElement = e.target.closest('.nav-tab');
                const tabName = tabElement.getAttribute('data-tab');
                if (tabName) {
                    this.switchTab(tabName);
                }
            }
        });

        // Session form submission
        const sessionForm = document.getElementById('sessionForm');
        if (sessionForm) {
            sessionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addSession(e);
            });
        }

        // Export CSV button
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.exportCSV();
            });
        }

        // Language selector
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.currentLanguage = e.target.value;
                this.updateLanguage();
            });
        }

        // Player filters
        const playerFilter = document.getElementById('playerFilter');
        if (playerFilter) {
            playerFilter.addEventListener('change', (e) => {
                this.filterHistory(e.target.value);
            });
        }

        const analysisPlayerFilter = document.getElementById('analysisPlayerFilter');
        if (analysisPlayerFilter) {
            analysisPlayerFilter.addEventListener('change', (e) => {
                this.updateCharts(e.target.value);
            });
        }

        // Prediction form
        const predictionForm = document.getElementById('predictionForm');
        if (predictionForm) {
            predictionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.makePrediction(e);
            });
        }

        // Delete session buttons - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-delete-session]')) {
                e.preventDefault();
                const sessionId = parseInt(e.target.closest('[data-delete-session]').getAttribute('data-delete-session'));
                this.deleteSession(sessionId);
            }
        });

        this.updatePlayerAutoComplete();
        console.log('Event listeners set up successfully');
    }

    switchTab(tabName) {
        console.log('Switching to tab:', tabName);
        
        // Update tab buttons
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(tabName);
        if (activeContent) {
            activeContent.classList.add('active');
        }

        // Update charts if switching to analysis tab
        if (tabName === 'analysis') {
            setTimeout(() => {
                this.updateCharts();
            }, 300);
        }
    }

    addSession(e) {
        e.preventDefault();
        console.log('Adding new session...');
        
        try {
            const playerInput = document.getElementById('playerName');
            const mapSizeInput = document.getElementById('mapSize');
            const luckInput = document.getElementById('luck');
            const chargesInput = document.getElementById('charges');
            const tokensInput = document.getElementById('tokens');

            if (!playerInput || !mapSizeInput || !luckInput || !chargesInput || !tokensInput) {
                this.showMessage('Erreur: Éléments de formulaire manquants', 'error');
                return;
            }

            const player = playerInput.value.trim();
            const mapSize = mapSizeInput.value;
            const luck = parseFloat(luckInput.value);
            const charges = parseInt(chargesInput.value);
            const tokens = parseInt(tokensInput.value);

            // Validation
            if (!player) {
                this.showMessage('Le nom du joueur est requis', 'error');
                playerInput.focus();
                return;
            }
            if (!mapSize) {
                this.showMessage('La taille de la map est requise', 'error');
                mapSizeInput.focus();
                return;
            }
            if (isNaN(luck) || luck < 0) {
                this.showMessage('La valeur de luck doit être un nombre positif', 'error');
                luckInput.focus();
                return;
            }
            if (isNaN(charges) || charges < 1) {
                this.showMessage('Le nombre de charges doit être au moins 1', 'error');
                chargesInput.focus();
                return;
            }
            if (isNaN(tokens) || tokens < 0) {
                this.showMessage('Le nombre de tokens doit être positif', 'error');
                tokensInput.focus();
                return;
            }

            const newSession = {
                id: Date.now(),
                date: new Date().toISOString(),
                player: player,
                mapSize: mapSize,
                luck: luck,
                charges: charges,
                tokens: tokens
            };

            this.sessions.unshift(newSession);
            this.saveSessions();
            this.updateStatistics();
            this.updateHistory();
            this.updatePlayerAutoComplete();
            this.updatePlayerFilters();
            
            // Reset form
            sessionForm.reset();
            
            this.showMessage(this.translations[this.currentLanguage].sessionAdded, 'success');
            console.log('Session added successfully:', newSession);

        } catch (error) {
            console.error('Error adding session:', error);
            this.showMessage('Erreur lors de l\'ajout de la session', 'error');
        }
    }

    deleteSession(sessionId) {
        console.log('Deleting session:', sessionId);
        
        try {
            this.sessions = this.sessions.filter(session => session.id !== sessionId);
            this.saveSessions();
            this.updateStatistics();
            this.updateHistory();
            this.updatePlayerFilters();
            this.showMessage(this.translations[this.currentLanguage].sessionDeleted, 'success');
        } catch (error) {
            console.error('Error deleting session:', error);
            this.showMessage('Erreur lors de la suppression', 'error');
        }
    }

    updateStatistics() {
        try {
            const totalSessionsEl = document.getElementById('totalSessions');
            const totalChargesEl = document.getElementById('totalCharges');
            const totalTokensEl = document.getElementById('totalTokens');
            const averageLuckEl = document.getElementById('averageLuck');
            const tokensPerChargeEl = document.getElementById('tokensPerCharge');
            const luckRangeEl = document.getElementById('luckRange');

            if (this.sessions.length === 0) {
                if (totalSessionsEl) totalSessionsEl.textContent = '0';
                if (totalChargesEl) totalChargesEl.textContent = '0';
                if (totalTokensEl) totalTokensEl.textContent = '0';
                if (averageLuckEl) averageLuckEl.textContent = '0';
                if (tokensPerChargeEl) tokensPerChargeEl.textContent = '0';
                if (luckRangeEl) luckRangeEl.textContent = '0 - 0';
                return;
            }

            const totalSessions = this.sessions.length;
            const totalCharges = this.sessions.reduce((sum, session) => sum + session.charges, 0);
            const totalTokens = this.sessions.reduce((sum, session) => sum + session.tokens, 0);
            const averageLuck = this.sessions.reduce((sum, session) => sum + session.luck, 0) / totalSessions;
            const tokensPerCharge = totalTokens / totalCharges;
            const luckValues = this.sessions.map(session => session.luck);
            const minLuck = Math.min(...luckValues);
            const maxLuck = Math.max(...luckValues);

            if (totalSessionsEl) totalSessionsEl.textContent = totalSessions.toLocaleString();
            if (totalChargesEl) totalChargesEl.textContent = totalCharges.toLocaleString();
            if (totalTokensEl) totalTokensEl.textContent = totalTokens.toLocaleString();
            if (averageLuckEl) averageLuckEl.textContent = averageLuck.toFixed(1);
            if (tokensPerChargeEl) tokensPerChargeEl.textContent = tokensPerCharge.toFixed(2);
            if (luckRangeEl) luckRangeEl.textContent = `${minLuck} - ${maxLuck}`;
        } catch (error) {
            console.error('Error updating statistics:', error);
        }
    }

    updateHistory(playerFilter = '') {
        try {
            const tbody = document.getElementById('historyTableBody');
            const emptyState = document.getElementById('emptyState');
            
            if (!tbody || !emptyState) return;
            
            let filteredSessions = this.sessions;
            if (playerFilter) {
                filteredSessions = this.sessions.filter(session => session.player === playerFilter);
            }

            if (filteredSessions.length === 0) {
                tbody.innerHTML = '';
                emptyState.style.display = 'block';
                return;
            }

            emptyState.style.display = 'none';
            
            tbody.innerHTML = filteredSessions.map(session => `
                <tr>
                    <td>${new Date(session.date).toLocaleString()}</td>
                    <td>${session.player}</td>
                    <td>${this.translations[this.currentLanguage].mapSizes[session.mapSize] || session.mapSize}</td>
                    <td>${session.luck}</td>
                    <td>${session.charges}</td>
                    <td>${session.tokens}</td>
                    <td>
                        <button class="btn btn--danger" data-delete-session="${session.id}">
                            🗑️ ${this.translations[this.currentLanguage].delete}
                        </button>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error('Error updating history:', error);
        }
    }

    filterHistory(playerName) {
        this.updateHistory(playerName);
    }

    updatePlayerAutoComplete() {
        try {
            const players = [...new Set(this.sessions.map(session => session.player))];
            const datalist = document.getElementById('playerList');
            if (datalist) {
                datalist.innerHTML = players.map(player => `<option value="${player}">`).join('');
            }
        } catch (error) {
            console.error('Error updating player autocomplete:', error);
        }
    }

    updatePlayerFilters() {
        try {
            const players = [...new Set(this.sessions.map(session => session.player))];
            
            // Update history filter
            const historyFilter = document.getElementById('playerFilter');
            if (historyFilter) {
                const currentHistoryValue = historyFilter.value;
                historyFilter.innerHTML = `<option value="">${this.translations[this.currentLanguage].allPlayers}</option>` +
                    players.map(player => `<option value="${player}" ${player === currentHistoryValue ? 'selected' : ''}>${player}</option>`).join('');
            }
            
            // Update analysis filter
            const analysisFilter = document.getElementById('analysisPlayerFilter');
            if (analysisFilter) {
                const currentAnalysisValue = analysisFilter.value;
                analysisFilter.innerHTML = `<option value="">${this.translations[this.currentLanguage].allPlayers}</option>` +
                    players.map(player => `<option value="${player}" ${player === currentAnalysisValue ? 'selected' : ''}>${player}</option>`).join('');
            }
            
            // Update prediction filter
            const predictionFilter = document.getElementById('predictionPlayer');
            if (predictionFilter) {
                const currentPredictionValue = predictionFilter.value;
                predictionFilter.innerHTML = `<option value="">${this.translations[this.currentLanguage].allPlayers}</option>` +
                    players.map(player => `<option value="${player}" ${player === currentPredictionValue ? 'selected' : ''}>${player}</option>`).join('');
            }
        } catch (error) {
            console.error('Error updating player filters:', error);
        }
    }

    setupCharts() {
        try {
            if (typeof Chart !== 'undefined') {
                Chart.defaults.color = '#e2e8f0';
                Chart.defaults.backgroundColor = 'rgba(0, 212, 170, 0.1)';
                Chart.defaults.borderColor = 'rgba(0, 212, 170, 0.3)';
                this.updateCharts();
                console.log('Charts initialized successfully');
            } else {
                console.warn('Chart.js not loaded');
            }
        } catch (error) {
            console.error('Error setting up charts:', error);
        }
    }

    updateCharts(playerFilter = '') {
        try {
            let filteredSessions = this.sessions;
            if (playerFilter) {
                filteredSessions = this.sessions.filter(session => session.player === playerFilter);
            }

            this.updateMapSizeChart(filteredSessions);
            this.updateLuckDistributionChart(filteredSessions);
            this.updateChargesAnalysisChart(filteredSessions);
            this.updatePerformanceChart(filteredSessions);
            this.updateTrendChart();
        } catch (error) {
            console.error('Error updating charts:', error);
        }
    }

    updateMapSizeChart(sessions) {
        try {
            const ctx = document.getElementById('mapSizeChart');
            if (!ctx || typeof Chart === 'undefined') return;

            const mapSizeData = sessions.reduce((acc, session) => {
                acc[session.mapSize] = (acc[session.mapSize] || 0) + session.tokens;
                return acc;
            }, {});

            const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'];
            const labels = Object.keys(mapSizeData).map(size => this.translations[this.currentLanguage].mapSizes[size] || size);
            const data = Object.values(mapSizeData);

            if (this.charts.mapSize) {
                this.charts.mapSize.destroy();
            }

            this.charts.mapSize = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Tokens Total',
                        data: data,
                        backgroundColor: colors,
                        borderColor: colors.map(color => color + '80'),
                        borderWidth: 2,
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: 'rgba(22, 33, 62, 0.9)',
                            titleColor: '#00d4aa',
                            bodyColor: '#e2e8f0',
                            borderColor: '#00d4aa',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        },
                        x: {
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error updating map size chart:', error);
        }
    }

    updateLuckDistributionChart(sessions) {
        try {
            const ctx = document.getElementById('luckChart');
            if (!ctx || typeof Chart === 'undefined') return;

            const luckRanges = this.createLuckRanges(sessions);
            const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'];

            if (this.charts.luck) {
                this.charts.luck.destroy();
            }

            this.charts.luck = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: luckRanges.labels,
                    datasets: [{
                        data: luckRanges.counts,
                        backgroundColor: colors,
                        borderColor: colors.map(color => color + '80'),
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#e2e8f0', padding: 20 }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(22, 33, 62, 0.9)',
                            titleColor: '#00d4aa',
                            bodyColor: '#e2e8f0',
                            borderColor: '#00d4aa',
                            borderWidth: 1
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error updating luck distribution chart:', error);
        }
    }

    createLuckRanges(sessions) {
        if (sessions.length === 0) return { labels: [], counts: [] };

        const luckValues = sessions.map(s => s.luck).sort((a, b) => a - b);
        const min = Math.min(...luckValues);
        const max = Math.max(...luckValues);
        const range = max - min;
        const rangeSize = Math.max(10, Math.ceil(range / 5));

        const ranges = [];
        for (let i = min; i <= max; i += rangeSize) {
            ranges.push({
                min: i,
                max: Math.min(i + rangeSize - 1, max),
                count: 0
            });
        }

        sessions.forEach(session => {
            const rangeIndex = ranges.findIndex(range => 
                session.luck >= range.min && session.luck <= range.max
            );
            if (rangeIndex !== -1) ranges[rangeIndex].count++;
        });

        return {
            labels: ranges.map(range => `${range.min}-${range.max}`),
            counts: ranges.map(range => range.count)
        };
    }

    updateChargesAnalysisChart(sessions) {
        try {
            const ctx = document.getElementById('chargesChart');
            if (!ctx || typeof Chart === 'undefined') return;

            const chargesData = sessions.reduce((acc, session) => {
                const range = this.getChargesRange(session.charges);
                acc[range] = acc[range] || { charges: 0, tokens: 0, count: 0 };
                acc[range].charges += session.charges;
                acc[range].tokens += session.tokens;
                acc[range].count++;
                return acc;
            }, {});

            const labels = Object.keys(chargesData).sort();
            const avgTokens = labels.map(range => chargesData[range].count > 0 ? chargesData[range].tokens / chargesData[range].count : 0);

            if (this.charts.charges) {
                this.charts.charges.destroy();
            }

            this.charts.charges = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Tokens Moyens',
                        data: avgTokens,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            labels: { color: '#e2e8f0', padding: 20 }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(22, 33, 62, 0.9)',
                            titleColor: '#00d4aa',
                            bodyColor: '#e2e8f0',
                            borderColor: '#00d4aa',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        },
                        x: {
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error updating charges analysis chart:', error);
        }
    }

    getChargesRange(charges) {
        if (charges <= 10) return '1-10';
        if (charges <= 15) return '11-15';
        if (charges <= 20) return '16-20';
        if (charges <= 25) return '21-25';
        return '26+';
    }

    updatePerformanceChart(sessions) {
        try {
            const ctx = document.getElementById('performanceChart');
            if (!ctx || typeof Chart === 'undefined') return;

            const last10Sessions = sessions.slice(0, 10).reverse();
            const labels = last10Sessions.map((_, index) => `Session ${index + 1}`);
            const efficiency = last10Sessions.map(session => session.tokens / session.charges);

            if (this.charts.performance) {
                this.charts.performance.destroy();
            }

            this.charts.performance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Efficacité (Tokens/Charge)',
                        data: efficiency,
                        backgroundColor: '#1FB8CD',
                        borderColor: '#1FB8CD',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: { color: '#e2e8f0', padding: 20 }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(22, 33, 62, 0.9)',
                            titleColor: '#00d4aa',
                            bodyColor: '#e2e8f0',
                            borderColor: '#00d4aa',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        },
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error updating performance chart:', error);
        }
    }

    updateTrendChart() {
        try {
            const ctx = document.getElementById('trendChart');
            if (!ctx || typeof Chart === 'undefined') return;

            const last7Sessions = this.sessions.slice(0, 7).reverse();
            const labels = last7Sessions.map((_, index) => `J-${6-index}`);
            const efficiency = last7Sessions.map(session => session.tokens / session.charges);

            if (this.charts.trend) {
                this.charts.trend.destroy();
            }

            this.charts.trend = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Tendance Efficacité',
                        data: efficiency,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: { color: '#e2e8f0', padding: 20 }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(22, 33, 62, 0.9)',
                            titleColor: '#00d4aa',
                            bodyColor: '#e2e8f0',
                            borderColor: '#00d4aa',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        },
                        x: {
                            grid: { color: 'rgba(0, 212, 170, 0.1)' },
                            ticks: { color: '#94a3b8' }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error updating trend chart:', error);
        }
    }

    makePrediction(e) {
        e.preventDefault();
        
        try {
            const player = document.getElementById('predictionPlayer').value;
            const mapSize = document.getElementById('predictionMapSize').value;
            const luck = parseFloat(document.getElementById('predictionLuck').value);
            const charges = parseInt(document.getElementById('predictionCharges').value);

            let relevantSessions = this.sessions;
            
            if (player) {
                relevantSessions = relevantSessions.filter(s => s.player === player);
            }

            if (relevantSessions.length === 0) {
                document.getElementById('predictionValue').textContent = 'Aucune donnée';
                document.getElementById('predictionConfidence').textContent = '0%';
                return;
            }

            const prediction = this.calculatePrediction(relevantSessions, mapSize, luck, charges);
            
            document.getElementById('predictionValue').textContent = Math.round(prediction.tokens);
            document.getElementById('predictionConfidence').textContent = `${Math.round(prediction.confidence)}%`;
            
            this.updatePredictionDetails(prediction, relevantSessions, mapSize, luck, charges);
            this.updateRecommendations(relevantSessions);
        } catch (error) {
            console.error('Error making prediction:', error);
        }
    }

    calculatePrediction(sessions, mapSize, luck, charges) {
        try {
            const mapSessions = sessions.filter(s => s.mapSize === mapSize);
            const baseSessions = mapSessions.length > 3 ? mapSessions : sessions;

            if (baseSessions.length === 0) {
                return { tokens: 0, confidence: 0 };
            }

            const avgTokensPerCharge = baseSessions.reduce((sum, s) => sum + (s.tokens / s.charges), 0) / baseSessions.length;
            const luckEffect = this.calculateLuckEffect(baseSessions, luck);
            
            const mapMultipliers = {
                'Petite': 0.8,
                'Moyenne': 1.0,
                'Grande': 1.3,
                'Très Grande': 1.6
            };
            
            const mapMultiplier = mapMultipliers[mapSize] || 1.0;
            const baseTokens = charges * avgTokensPerCharge;
            const predictedTokens = baseTokens * luckEffect * mapMultiplier;
            const confidence = Math.min(95, Math.max(50, (baseSessions.length / this.sessions.length) * 100));
            
            return {
                tokens: predictedTokens,
                confidence: confidence,
                breakdown: {
                    base: baseTokens,
                    luckEffect: luckEffect,
                    mapMultiplier: mapMultiplier,
                    avgTokensPerCharge: avgTokensPerCharge
                }
            };
        } catch (error) {
            console.error('Error calculating prediction:', error);
            return { tokens: 0, confidence: 0, breakdown: {} };
        }
    }

    calculateLuckEffect(sessions, targetLuck) {
        if (sessions.length === 0) return 1.0;
        
        const avgLuck = sessions.reduce((sum, s) => sum + s.luck, 0) / sessions.length;
        const luckRatio = targetLuck / avgLuck;
        return Math.pow(luckRatio, 0.7);
    }

    updatePredictionDetails(prediction, sessions, mapSize, luck, charges) {
        try {
            const details = document.getElementById('predictionDetails');
            if (!details) return;
            
            details.innerHTML = `
                <div class="prediction-breakdown">
                    <h4>Détails de la Prédiction</h4>
                    <div class="breakdown-item">
                        <span>Base (${charges} charges):</span>
                        <span>${Math.round(prediction.breakdown.base || 0)} tokens</span>
                    </div>
                    <div class="breakdown-item">
                        <span>Effet Luck (${luck}):</span>
                        <span>×${(prediction.breakdown.luckEffect || 0).toFixed(2)}</span>
                    </div>
                    <div class="breakdown-item">
                        <span>Multiplicateur Map (${mapSize}):</span>
                        <span>×${prediction.breakdown.mapMultiplier || 0}</span>
                    </div>
                    <div class="breakdown-item">
                        <span>Efficacité moyenne:</span>
                        <span>${(prediction.breakdown.avgTokensPerCharge || 0).toFixed(2)} tokens/charge</span>
                    </div>
                    <div class="breakdown-item">
                        <span>Données utilisées:</span>
                        <span>${sessions.length} sessions</span>
                    </div>
                </div>
            `;
        } catch (error) {
            console.error('Error updating prediction details:', error);
        }
    }

    updateRecommendations(sessions) {
        try {
            const grid = document.getElementById('recommendationsGrid');
            if (!grid) return;
            
            if (sessions.length < 3) {
                grid.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">💡</div>
                        <p>Ajoutez plus de sessions pour voir les recommandations</p>
                    </div>
                `;
                return;
            }

            const recommendations = this.generateRecommendations(sessions);
            
            grid.innerHTML = recommendations.map(rec => `
                <div class="recommendation-card">
                    <div class="recommendation-title">${rec.title}</div>
                    <div class="recommendation-value">${rec.value}</div>
                    <div class="recommendation-desc">${rec.description}</div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error updating recommendations:', error);
        }
    }

    generateRecommendations(sessions) {
        try {
            const recommendations = [];
            
            // Best map size
            const mapEfficiency = sessions.reduce((acc, s) => {
                acc[s.mapSize] = acc[s.mapSize] || { tokens: 0, charges: 0, count: 0 };
                acc[s.mapSize].tokens += s.tokens;
                acc[s.mapSize].charges += s.charges;
                acc[s.mapSize].count++;
                return acc;
            }, {});
            
            const bestMap = Object.entries(mapEfficiency).reduce((best, [map, data]) => {
                const efficiency = data.tokens / data.charges;
                return efficiency > best.efficiency ? { map, efficiency } : best;
            }, { map: '', efficiency: 0 });
            
            if (bestMap.map) {
                recommendations.push({
                    title: 'Meilleure Map',
                    value: this.translations[this.currentLanguage].mapSizes[bestMap.map],
                    description: `Efficacité: ${bestMap.efficiency.toFixed(2)}`
                });
            }
            
            // Optimal luck range
            const topPerformers = sessions
                .sort((a, b) => (b.tokens / b.charges) - (a.tokens / a.charges))
                .slice(0, Math.ceil(sessions.length * 0.3));
            
            const optimalLuck = topPerformers.reduce((sum, s) => sum + s.luck, 0) / topPerformers.length;
            
            recommendations.push({
                title: 'Luck Optimale',
                value: Math.round(optimalLuck),
                description: `Top 30% performers`
            });
            
            return recommendations;
        } catch (error) {
            console.error('Error generating recommendations:', error);
            return [];
        }
    }

    exportCSV() {
        try {
            const headers = ['Date', 'Joueur', 'Taille Map', 'Luck', 'Charges', 'Tokens'];
            const csvContent = [
                headers.join(','),
                ...this.sessions.map(session => [
                    new Date(session.date).toLocaleString(),
                    `"${session.player}"`,
                    `"${session.mapSize}"`,
                    session.luck,
                    session.charges,
                    session.tokens
                ].join(','))
            ].join('\n');
            
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `worldshards-sessions-${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            this.showMessage('CSV exporté avec succès!', 'success');
            console.log('CSV export completed');
        } catch (error) {
            console.error('Error exporting CSV:', error);
            this.showMessage('Erreur lors de l\'export CSV', 'error');
        }
    }

    detectLanguage() {
        try {
            const browserLang = navigator.language.slice(0, 2);
            const savedLang = localStorage.getItem('worldshards-language');
            
            if (savedLang && this.translations[savedLang]) {
                this.currentLanguage = savedLang;
            } else if (this.translations[browserLang]) {
                this.currentLanguage = browserLang;
            }
            
            const languageSelect = document.getElementById('languageSelect');
            if (languageSelect) {
                languageSelect.value = this.currentLanguage;
            }
        } catch (error) {
            console.error('Error detecting language:', error);
        }
    }

    updateLanguage() {
        try {
            localStorage.setItem('worldshards-language', this.currentLanguage);
            
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                if (this.translations[this.currentLanguage][key]) {
                    element.textContent = this.translations[this.currentLanguage][key];
                }
            });

            this.updateSelectOptions();
            this.updateHistory(document.getElementById('playerFilter')?.value || '');
            this.updatePlayerFilters();
        } catch (error) {
            console.error('Error updating language:', error);
        }
    }

    updateSelectOptions() {
        try {
            const mapSizeSelect = document.getElementById('mapSize');
            if (mapSizeSelect) {
                const currentValue = mapSizeSelect.value;
                mapSizeSelect.innerHTML = `
                    <option value="">Sélectionnez...</option>
                    <option value="Petite">${this.translations[this.currentLanguage].mapSizes["Petite"]}</option>
                    <option value="Moyenne">${this.translations[this.currentLanguage].mapSizes["Moyenne"]}</option>
                    <option value="Grande">${this.translations[this.currentLanguage].mapSizes["Grande"]}</option>
                    <option value="Très Grande">${this.translations[this.currentLanguage].mapSizes["Très Grande"]}</option>
                `;
                mapSizeSelect.value = currentValue;
            }

            const predictionMapSelect = document.getElementById('predictionMapSize');
            if (predictionMapSelect) {
                const currentPredictionValue = predictionMapSelect.value;
                predictionMapSelect.innerHTML = `
                    <option value="Petite">${this.translations[this.currentLanguage].mapSizes["Petite"]}</option>
                    <option value="Moyenne">${this.translations[this.currentLanguage].mapSizes["Moyenne"]}</option>
                    <option value="Grande">${this.translations[this.currentLanguage].mapSizes["Grande"]}</option>
                    <option value="Très Grande">${this.translations[this.currentLanguage].mapSizes["Très Grande"]}</option>
                `;
                predictionMapSelect.value = currentPredictionValue;
            }
        } catch (error) {
            console.error('Error updating select options:', error);
        }
    }

    showMessage(message, type = 'success') {
        try {
            const container = document.getElementById('messageContainer');
            if (!container) return;
            
            const messageEl = document.createElement('div');
            messageEl.className = `message ${type}`;
            messageEl.textContent = message;
            
            container.appendChild(messageEl);
            
            setTimeout(() => {
                messageEl.style.opacity = '0';
                messageEl.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (container.contains(messageEl)) {
                        container.removeChild(messageEl);
                    }
                }, 300);
            }, 3000);
        } catch (error) {
            console.error('Error showing message:', error);
        }
    }

    saveSessions() {
        try {
            localStorage.setItem('worldshards-sessions', JSON.stringify(this.sessions));
        } catch (error) {
            console.error('Error saving sessions:', error);
        }
    }

    loadSessions() {
        try {
            const saved = localStorage.getItem('worldshards-sessions');
            if (saved) {
                this.sessions = JSON.parse(saved);
            }
        } catch (error) {
            console.error('Error loading sessions:', error);
            this.sessions = [];
        }
    }
}

// CSS for prediction breakdown
const style = document.createElement('style');
style.textContent = `
    .prediction-breakdown {
        background: rgba(15, 76, 117, 0.2);
        border-radius: var(--radius-base);
        padding: var(--space-16);
        margin-top: var(--space-16);
    }
    
    .prediction-breakdown h4 {
        color: var(--gaming-teal);
        margin-bottom: var(--space-12);
        font-size: var(--font-size-base);
    }
    
    .breakdown-item {
        display: flex;
        justify-content: space-between;
        padding: var(--space-6) 0;
        border-bottom: 1px solid rgba(0, 212, 170, 0.1);
    }
    
    .breakdown-item:last-child {
        border-bottom: none;
    }
    
    .breakdown-item span:first-child {
        color: var(--color-text-secondary);
    }
    
    .breakdown-item span:last-child {
        color: var(--color-text);
        font-weight: 500;
    }
    
    .recommendation-desc {
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        margin-top: var(--space-4);
    }
`;
document.head.appendChild(style);

// Initialize the application
const app = new WorldShardsTracker();
app.init();

// Make app globally available
window.app = app;
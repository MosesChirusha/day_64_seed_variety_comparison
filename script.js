(function() {
            // ---------- sample seed data ----------
            const SAMPLE_SEEDS = [
                { id: 's1', name: 'Maize H614', yield: 5200, cost: 28, days: 140 },
                { id: 's2', name: 'Maize SC 719', yield: 5800, cost: 32, days: 135 },
                { id: 's3', name: 'Wheat Kenya Pasa', yield: 3500, cost: 22, days: 110 },
                { id: 's4', name: 'Beans Mwezi Moja', yield: 1800, cost: 18, days: 75 },
                { id: 's5', name: 'Rice Komboka', yield: 4200, cost: 35, days: 150 }
            ];

            const STORAGE_KEY = 'seedComparison';

            // ---------- state ----------
            let seeds = [];

            // ---------- DOM elements ----------
            const container = document.getElementById('seedsContainer');
            const insightsPanel = document.getElementById('insightsPanel');
            const seedNameInput = document.getElementById('seedName');
            const yieldInput = document.getElementById('yield');
            const costInput = document.getElementById('cost');
            const daysInput = document.getElementById('days');
            const addBtn = document.getElementById('addBtn');
            const resetBtn = document.getElementById('resetBtn');

            // ---------- load from localStorage ----------
            function loadSeeds() {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored) {
                    try {
                        seeds = JSON.parse(stored);
                        // ensure all required fields (in case of old schema)
                        seeds = seeds.filter(s => s.name && typeof s.yield === 'number' && typeof s.cost === 'number' && typeof s.days === 'number');
                    } catch (e) {
                        seeds = [...SAMPLE_SEEDS];
                    }
                } else {
                    seeds = [...SAMPLE_SEEDS];
                }
                saveSeeds();
            }

            function saveSeeds() {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
            }

            // ---------- render table and insights ----------
            function render() {
                if (seeds.length === 0) {
                    container.innerHTML = `<div class="empty-message">No seed varieties added. Add one above.</div>`;
                    insightsPanel.innerHTML = '';
                    return;
                }

                // find best in each category
                const bestYield = Math.max(...seeds.map(s => s.yield));
                const bestCost = Math.min(...seeds.map(s => s.cost));
                const bestDays = Math.min(...seeds.map(s => s.days));

                let tableHtml = `
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>variety</th>
                                    <th>yield (kg/ha)</th>
                                    <th>cost ($/bag)</th>
                                    <th>days to harvest</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                `;

                seeds.forEach(seed => {
                    const yieldClass = seed.yield === bestYield ? 'best-yield' : '';
                    const costClass = seed.cost === bestCost ? 'best-cost' : '';
                    const daysClass = seed.days === bestDays ? 'best-days' : '';
                    tableHtml += `
                        <tr>
                            <td class="${yieldClass} ${costClass} ${daysClass}">${escapeHtml(seed.name)}</td>
                            <td class="${yieldClass}">${seed.yield.toFixed(1)}</td>
                            <td class="${costClass}">$${seed.cost.toFixed(2)}</td>
                            <td class="${daysClass}">${seed.days}</td>
                            <td><button class="delete-btn small" data-id="${escapeHtml(seed.id)}">✕ remove</button></td>
                        </tr>
                    `;
                });

                tableHtml += `
                            </tbody>
                        </table>
                    </div>
                `;

                container.innerHTML = tableHtml;

                // attach delete events
                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', handleDelete);
                });

                // render insights
                const bestYieldSeed = seeds.find(s => s.yield === bestYield);
                const bestCostSeed = seeds.find(s => s.cost === bestCost);
                const bestDaysSeed = seeds.find(s => s.days === bestDays);

                insightsPanel.innerHTML = `
                    <div class="insight-item"><span>highest yield:</span> <strong>${escapeHtml(bestYieldSeed.name)} (${bestYield} kg/ha)</strong></div>
                    <div class="insight-item"><span>lowest cost:</span> <strong>${escapeHtml(bestCostSeed.name)} ($${bestCost.toFixed(2)})</strong></div>
                    <div class="insight-item"><span>quickest harvest:</span> <strong>${escapeHtml(bestDaysSeed.name)} (${bestDays} days)</strong></div>
                `;
            }

            function escapeHtml(unsafe) {
                if (!unsafe) return '';
                return unsafe
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#039;');
            }

            // ---------- handle add seed ----------
            function addSeed() {
                const name = seedNameInput.value.trim();
                const yieldVal = parseFloat(yieldInput.value);
                const costVal = parseFloat(costInput.value);
                const daysVal = parseInt(daysInput.value, 10);

                if (!name) {
                    alert('Please enter a variety name.');
                    return;
                }
                if (isNaN(yieldVal) || yieldVal <= 0) {
                    alert('Please enter a positive yield.');
                    return;
                }
                if (isNaN(costVal) || costVal <= 0) {
                    alert('Please enter a positive cost.');
                    return;
                }
                if (isNaN(daysVal) || daysVal <= 0) {
                    alert('Please enter positive days to harvest.');
                    return;
                }

                const newSeed = {
                    id: 'seed_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8),
                    name: name,
                    yield: yieldVal,
                    cost: costVal,
                    days: daysVal
                };

                seeds.push(newSeed);
                saveSeeds();
                render();

                // clear inputs
                seedNameInput.value = '';
                yieldInput.value = '';
                costInput.value = '';
                daysInput.value = '';
            }

            // ---------- handle delete ----------
            function handleDelete(e) {
                const id = e.target.dataset.id;
                seeds = seeds.filter(s => s.id !== id);
                saveSeeds();
                render();
            }

            // ---------- reset to samples ----------
            function resetToSamples() {
                seeds = SAMPLE_SEEDS.map(s => ({ ...s, id: s.id || 'sample_' + Math.random().toString(36).substring(2, 8) }));
                saveSeeds();
                render();
            }

            // ---------- event listeners ----------
            addBtn.addEventListener('click', addSeed);
            resetBtn.addEventListener('click', resetToSamples);

            // allow enter in inputs
            [seedNameInput, yieldInput, costInput, daysInput].forEach(input => {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        addSeed();
                    }
                });
            });

            // initial load
            loadSeeds();
            render();
        })();
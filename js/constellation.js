/**
 * Constellation Animation for Devagaya AI Hero Section
 * ---------------------------------------------------------------------------
 * Floating nodes with connecting lines, mouse repulsion, and click-to-reveal
 * service cards that pause the animation.
 */
(function () {
    'use strict';

    // ── Node Data ─────────────────────────────────────────────────────────
    const NODES_DATA = [
        { label: 'Decision Engine',   symbol: '🧠', color: '#ff69b4', size: 'lg',
          service: 'Turn complex data into clear, actionable decisions in real time. Our AI-driven engine processes thousands of data points to surface the insights that matter most to your business.',
          tags: ['Real-time Analytics', 'Business Intelligence', 'Insight Automation'] },
        { label: 'AI Agents',         symbol: '⚙️', color: '#ff69b4', size: 'lg',
          service: 'Autonomous agents that handle tasks, workflows, and decision-making 24/7. From customer support to sales automation — systems that never sleep.',
          tags: ['24/7 Automation', 'Task Orchestration', 'Autonomous Systems'] },
        { label: 'ML Pipeline',       symbol: '🔬', color: '#ff69b4', size: 'lg',
          service: 'End-to-end machine learning pipelines for training, deploying, and monitoring predictive models at scale. From data ingestion to production inference.',
          tags: ['Model Training', 'MLOps', 'Production Deployment'] },
        { label: 'Data Analytics',    symbol: '📊', color: '#ff69b4', size: 'md',
          service: 'Predictive analytics and BI dashboards that drive growth. Understand market trends, customer behavior, and operational patterns before they emerge.',
          tags: ['Predictive Models', 'BI Dashboards', 'Trend Analysis'] },
        { label: 'Smart Chatbot',     symbol: '💬', color: '#ff69b4', size: 'md',
          service: 'AI-powered conversational agents for customer support, lead qualification, and internal helpdesk. Natural language understanding with multi-channel deployment.',
          tags: ['NLU', 'Multi-channel', 'Lead Qualification'] },
        { label: 'Secure Data',       symbol: '🔒', color: '#ff69b4', size: 'md',
          service: 'Enterprise-grade data security with end-to-end encryption, access controls, and compliance frameworks (GDPR, SOC2). Your data stays protected.',
          tags: ['Encryption', 'GDPR Compliance', 'Access Control'] },
        { label: 'Scale Up',          symbol: '📈', color: '#ff69b4', size: 'md',
          service: 'Infrastructure designed for exponential growth. Auto-scaling architectures, load balancing, and performance optimization to handle any demand.',
          tags: ['Auto-scaling', 'Load Balancing', 'High Availability'] },
        { label: 'NLP Engine',        symbol: '🗣️', color: '#ff69b4', size: 'md',
          service: 'Natural Language Processing for sentiment analysis, document classification, entity extraction, and text summarization. Unlock insights from unstructured text.',
          tags: ['Sentiment Analysis', 'Entity Extraction', 'Summarization'] },
        { label: 'Prediction',        symbol: '🎯', color: '#ff69b4', size: 'md',
          service: 'Forecasting models for revenue, demand, churn, and market movements. Make confident decisions backed by data-driven predictions.',
          tags: ['Forecasting', 'Churn Prediction', 'Demand Planning'] },
        { label: 'Auto Reports',      symbol: '📋', color: '#ff69b4', size: 'md',
          service: 'Automated report generation with scheduled delivery. Transform raw data into executive-ready insights with zero manual effort.',
          tags: ['Scheduled Reports', 'Executive Dashboards', 'Data Export'] },
        { label: 'API Integration',   symbol: '🔗', color: '#b0c4de', size: 'sm',
          service: 'Seamless integration with your existing tech stack — CRMs, ERPs, payment systems, and custom APIs. Connect everything in one intelligent layer.',
          tags: ['REST APIs', 'Webhooks', 'Third-party Connect'] },
        { label: 'Fast Deploy',       symbol: '🚀', color: '#b0c4de', size: 'sm',
          service: 'Rapid deployment with CI/CD pipelines, containerized environments, and one-click rollouts. From prototype to production in days, not months.',
          tags: ['CI/CD', 'Docker', 'One-click Deploy'] },
        { label: 'Cloud AI',          symbol: '☁️', color: '#b0c4de', size: 'sm',
          service: 'Cloud-native AI solutions optimized for AWS, GCP, and Azure. Hybrid and multi-cloud architectures for maximum flexibility.',
          tags: ['AWS', 'GCP', 'Multi-cloud'] },
        { label: 'Workflow AI',       symbol: '🔄', color: '#b0c4de', size: 'sm',
          service: 'Intelligent workflow automation that eliminates repetitive tasks. Orchestrate multi-step processes with built-in decision logic.',
          tags: ['Process Automation', 'Decision Logic', 'Task Routing'] },
        { label: 'Computer Vision',   symbol: '👁️', color: '#ff69b4', size: 'md',
          service: 'Image and video analysis for quality inspection, object detection, facial recognition, and document processing. See what humans might miss.',
          tags: ['Object Detection', 'OCR', 'Quality Inspection'] },
        { label: 'Voice AI',          symbol: '🎙️', color: '#b0c4de', size: 'sm',
          service: 'Voice-enabled AI for transcription, voice commands, and audio analytics. Build voice-first experiences for your customers.',
          tags: ['Transcription', 'Voice Commands', 'Audio Analytics'] },
        { label: 'RAG Systems',       symbol: '📚', color: '#ff69b4', size: 'md',
          service: 'Retrieval-Augmented Generation for domain-specific AI assistants. Connect LLMs to your knowledge base for accurate, contextual responses.',
          tags: ['LLM Integration', 'Knowledge Base', 'Context-aware AI'] },
        { label: 'Edge Computing',    symbol: '⚡', color: '#b0c4de', size: 'sm',
          service: 'On-device AI inference for low-latency applications. Process data at the edge for real-time IoT, manufacturing, and mobile experiences.',
          tags: ['IoT', 'Low Latency', 'On-device AI'] },
        { label: 'Neural Networks',   symbol: '🕸️', color: '#ff69b4', size: 'md',
          service: 'Custom deep learning architectures — CNNs, transformers, and GNNs tailored to your domain. Advanced pattern recognition at scale.',
          tags: ['Deep Learning', 'Transformers', 'Custom Models'] },
        { label: 'Real-Time Sync',    symbol: '🔁', color: '#b0c4de', size: 'sm',
          service: 'Real-time data synchronization across systems and devices. WebSocket-based live updates for dashboards, collaboration, and monitoring.',
          tags: ['WebSockets', 'Live Updates', 'Data Sync'] },
        { label: 'Anomaly Detection', symbol: '🛡️', color: '#ff69b4', size: 'sm',
          service: 'AI-powered anomaly detection for fraud prevention, system monitoring, and quality assurance. Catch outliers before they become problems.',
          tags: ['Fraud Detection', 'System Monitoring', 'QA'] },
        { label: 'Knowledge Graph',   symbol: '🌐', color: '#b0c4de', size: 'sm',
          service: 'Build interconnected knowledge graphs for semantic search, recommendation engines, and intelligent data discovery across your organization.',
          tags: ['Semantic Search', 'Recommendations', 'Data Discovery'] },
    ];

    // ── Config ─────────────────────────────────────────────────────────────
    const LINE_MAX_DIST     = 200;
    const NODE_SPEED        = 0.28;
    const MOUSE_REPEL_DIST  = 130;
    const MOUSE_REPEL_FORCE = 2.8;
    const PADDING           = 50;
    const NODE_REPEL_DIST   = 110;
    const NODE_REPEL_FORCE  = 0.18;

    // ── State ──────────────────────────────────────────────────────────────
    let canvas, ctx, container, nodesContainer;
    let W = 0, H = 0;
    let mouse = { x: -9999, y: -9999 };
    let nodes = [];
    let activeCard = null;
    let paused = false;
    let raf;

    // ── Node class ─────────────────────────────────────────────────────────
    class Node {
        constructor(data, index, totalCount) {
            this.label   = data.label;
            this.symbol  = data.symbol;
            this.color   = data.color;
            this.service = data.service;
            this.tags    = data.tags || [];
            this.sizeClass = data.size;

            // Grid-based initial distribution
            const cols  = Math.ceil(Math.sqrt(totalCount * (W / H)));
            const rows  = Math.ceil(totalCount / cols);
            const col   = index % cols;
            const row   = Math.floor(index / cols);
            const cellW = (W - PADDING * 2) / cols;
            const cellH = (H - PADDING * 2) / rows;

            this.x = PADDING + col * cellW + cellW / 2 + (Math.random() - 0.5) * cellW * 0.5;
            this.y = PADDING + row * cellH + cellH / 2 + (Math.random() - 0.5) * cellH * 0.5;
            this.x = Math.max(PADDING, Math.min(W - PADDING, this.x));
            this.y = Math.max(PADDING, Math.min(H - PADDING, this.y));

            const angle = Math.random() * Math.PI * 2;
            const speed = NODE_SPEED * (0.5 + Math.random() * 0.7);
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;

            // DOM element
            this.el = document.createElement('div');
            this.el.className = `constellation-node ${this.sizeClass === 'lg' ? 'size-lg' : this.sizeClass === 'sm' ? 'size-sm' : ''}`;
            this.el.style.setProperty('--node-color', this.color);
            this.el.innerHTML = `
                <span class="node-orb"></span>
                <span class="node-label"><span class="node-symbol">${this.symbol}</span>${this.label}</span>
            `;

            this.el.addEventListener('click', (e) => {
                e.stopPropagation();
                showServiceCard(this);
            });

            nodesContainer.appendChild(this.el);
        }

        update() {
            if (paused) return;

            // Mouse repulsion
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < MOUSE_REPEL_DIST && dist > 0) {
                const force = (MOUSE_REPEL_DIST - dist) / MOUSE_REPEL_DIST * MOUSE_REPEL_FORCE;
                this.vx += (dx / dist) * force * 0.1;
                this.vy += (dy / dist) * force * 0.1;
            }

            // Node-to-node repulsion
            for (let i = 0; i < nodes.length; i++) {
                const other = nodes[i];
                if (other === this) continue;
                const ndx = this.x - other.x;
                const ndy = this.y - other.y;
                const ndist = Math.sqrt(ndx * ndx + ndy * ndy);
                if (ndist < NODE_REPEL_DIST && ndist > 0) {
                    const repel = (NODE_REPEL_DIST - ndist) / NODE_REPEL_DIST * NODE_REPEL_FORCE;
                    this.vx += (ndx / ndist) * repel;
                    this.vy += (ndy / ndist) * repel;
                }
            }

            this.vx *= 0.993;
            this.vy *= 0.993;

            const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (speed < NODE_SPEED * 0.2 && speed > 0) {
                this.vx *= (NODE_SPEED * 0.2) / speed;
                this.vy *= (NODE_SPEED * 0.2) / speed;
            }
            if (speed > NODE_SPEED * 3) {
                this.vx *= (NODE_SPEED * 3) / speed;
                this.vy *= (NODE_SPEED * 3) / speed;
            }

            this.x += this.vx;
            this.y += this.vy;

            if (this.x < PADDING)     { this.x = PADDING;     this.vx = Math.abs(this.vx); }
            if (this.x > W - PADDING) { this.x = W - PADDING; this.vx = -Math.abs(this.vx); }
            if (this.y < PADDING)     { this.y = PADDING;     this.vy = Math.abs(this.vy); }
            if (this.y > H - PADDING) { this.y = H - PADDING; this.vy = -Math.abs(this.vy); }

            this.el.style.left = this.x + 'px';
            this.el.style.top  = this.y + 'px';
        }
    }

    // ── Service Card ───────────────────────────────────────────────────────
    function showServiceCard(node) {
        // If same node, close
        if (activeCard && activeCard.node === node) {
            closeServiceCard();
            return;
        }
        closeServiceCard();

        // PAUSE animation
        paused = true;
        container.classList.add('paused');

        // Dim all nodes except clicked
        nodes.forEach(n => n.el.classList.add('dimmed'));
        node.el.classList.remove('dimmed');
        node.el.classList.add('active');

        // Build the card
        const card = document.createElement('div');
        card.className = 'service-detail-card';
        card.innerHTML = `
            <div class="sdc-backdrop"></div>
            <div class="sdc-content">
                <button class="sdc-close" aria-label="Close">×</button>
                <div class="sdc-header">
                    <span class="sdc-icon" style="color:${node.color}">${node.symbol}</span>
                    <h3 class="sdc-title">${node.label}</h3>
                </div>
                <p class="sdc-body">${node.service}</p>
                <div class="sdc-tags">
                    ${node.tags.map(t => `<span class="sdc-tag">${t}</span>`).join('')}
                </div>
                <a href="#contact" class="btn btn-primary sdc-cta" data-modal>
                    Get Started <span class="arrow">→</span>
                </a>
            </div>
        `;

        // Close handlers
        card.querySelector('.sdc-close').addEventListener('click', (e) => {
            e.stopPropagation();
            closeServiceCard();
        });
        card.querySelector('.sdc-backdrop').addEventListener('click', (e) => {
            e.stopPropagation();
            closeServiceCard();
        });
        card.querySelector('.sdc-cta').addEventListener('click', () => {
            closeServiceCard();
        });

        container.appendChild(card);

        // Animate in
        requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('visible'));
        });

        activeCard = { node, el: card };
    }

    function closeServiceCard() {
        if (!activeCard) return;

        activeCard.el.classList.remove('visible');
        activeCard.node.el.classList.remove('active');

        // Undim all nodes
        nodes.forEach(n => n.el.classList.remove('dimmed'));

        const el = activeCard.el;
        setTimeout(() => el.remove(), 350);

        activeCard = null;

        // RESUME animation
        paused = false;
        container.classList.remove('paused');
    }

    // ── Drawing ─────────────────────────────────────────────────────────────
    function drawLines() {
        ctx.clearRect(0, 0, W, H);
        const lineAlpha = paused ? 0.06 : 0.2;
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i], b = nodes[j];
                const dx = a.x - b.x, dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < LINE_MAX_DIST) {
                    const opacity = 1 - dist / LINE_MAX_DIST;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(100, 120, 160, ${lineAlpha * opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    // ── Animation Loop ──────────────────────────────────────────────────────
    function animate() {
        nodes.forEach(n => n.update());
        drawLines();
        raf = requestAnimationFrame(animate);
    }

    // ── Resize ──────────────────────────────────────────────────────────────
    function resize() {
        const rect = container.getBoundingClientRect();
        W = rect.width; H = rect.height;
        canvas.width  = W * window.devicePixelRatio;
        canvas.height = H * window.devicePixelRatio;
        canvas.style.width  = W + 'px';
        canvas.style.height = H + 'px';
        ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
        nodes.forEach(n => {
            n.x = Math.min(Math.max(n.x, PADDING), W - PADDING);
            n.y = Math.min(Math.max(n.y, PADDING), H - PADDING);
        });
    }

    // ── Init ────────────────────────────────────────────────────────────────
    function init() {
        container      = document.getElementById('heroConstellation');
        canvas         = document.getElementById('constellationCanvas');
        nodesContainer = document.getElementById('constellationNodes');
        if (!container || !canvas || !nodesContainer) return;

        ctx = canvas.getContext('2d');
        resize();

        const shuffled = [...NODES_DATA].sort(() => Math.random() - 0.5);
        shuffled.forEach((data, i) => nodes.push(new Node(data, i, shuffled.length)));

        container.addEventListener('mousemove', (e) => {
            if (paused) return;
            const rect = container.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });
        container.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

        // ESC to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeServiceCard();
        });

        window.addEventListener('resize', resize);
        animate();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

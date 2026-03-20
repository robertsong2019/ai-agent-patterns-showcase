// AI Agent Patterns Showcase - Interactive Demo

// Pattern Demos
const patternDemos = {
    chaining: {
        title: "Prompt Chaining Demo 🔗",
        content: `
            <h3>Scenario: Generate Marketing Copy</h3>
            <div class="demo-flow">
                <div class="demo-step">
                    <h4>Step 1: Generate English Copy</h4>
                    <div class="demo-code">
                        Input: "Write marketing copy for a new AI coding assistant"<br>
                        Output: "Introducing CodeBuddy - your AI-powered coding companion..."
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step">
                    <h4>Step 2: Translate to Spanish</h4>
                    <div class="demo-code">
                        Input: "Translate to Spanish"<br>
                        Output: "Presentamos CodeBuddy - tu compañero de programación con IA..."
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step">
                    <h4>Step 3: Review for Brand Consistency</h4>
                    <div class="demo-code">
                        Input: "Check brand guidelines"<br>
                        Output: "✓ Tone: Friendly and professional<br>✓ Terminology: Consistent<br>✗ Issue: Add trademark symbol to product name"
                    </div>
                </div>
            </div>
            <div class="demo-advantages">
                <h4>Advantages</h4>
                <ul>
                    <li>✅ Clear task decomposition</li>
                    <li>✅ Easy to debug each step</li>
                    <li>✅ Predictable execution flow</li>
                </ul>
            </div>
        `
    },
    routing: {
        title: "Routing Demo 🛤️",
        content: `
            <h3>Scenario: Customer Support</h3>
            <div class="demo-flow">
                <div class="demo-step">
                    <h4>Input: Customer Query</h4>
                    <div class="demo-code">
                        "I want to return my order, it's defective"
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step">
                    <h4>Router: Classify</h4>
                    <div class="demo-code">
                        Classification: <strong>REFUND</strong> (95% confidence)
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step">
                    <h4>Route to Refund Process</h4>
                    <div class="demo-code">
                        Executing refund workflow...<br>
                        1. Verify order ID<br>
                        2. Check return policy<br>
                        3. Process refund<br>
                        4. Send confirmation email
                    </div>
                </div>
            </div>
            <div class="demo-advantages">
                <h4>Advantages</h4>
                <ul>
                    <li>✅ Specialized handling per category</li>
                    <li>✅ Better user experience</li>
                    <li>✅ Easier to optimize each route</li>
                </ul>
            </div>
        `
    },
    parallel: {
        title: "Parallelization Demo ⚡",
        content: `
            <h3>Scenario: Code Review</h3>
            <div class="demo-flow">
                <div class="demo-step">
                    <h4>Input: Pull Request</h4>
                    <div class="demo-code">
                        PR #42: Add new feature X
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-parallel">
                    <div class="demo-step small">
                        <h4>Security Review</h4>
                        <div class="demo-code">
                            ✓ No SQL injection<br>
                            ✓ Input validated<br>
                            ⚠ Add rate limiting
                        </div>
                    </div>
                    <div class="demo-step small">
                        <h4>Performance Review</h4>
                        <div class="demo-code">
                            ✓ Efficient algorithm<br>
                            ⚠ Cache database query<br>
                            ✓ No memory leaks
                        </div>
                    </div>
                    <div class="demo-step small">
                        <h4>Style Review</h4>
                        <div class="demo-code">
                            ✓ Consistent naming<br>
                            ✓ Proper indentation<br>
                            ⚠ Add more comments
                        </div>
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step">
                    <h4>Aggregate Results</h4>
                    <div class="demo-code">
                        Total: 3 warnings, 7 passes<br>
                        Recommendation: Approve with minor changes
                    </div>
                </div>
            </div>
            <div class="demo-advantages">
                <h4>Advantages</h4>
                <ul>
                    <li>✅ Faster execution (3x speedup)</li>
                    <li>✅ Multiple perspectives</li>
                    <li>✅ Comprehensive analysis</li>
                </ul>
            </div>
        `
    },
    orchestrator: {
        title: "Orchestrator-Workers Demo 🎼",
        content: `
            <h3>Scenario: Complex Coding Task</h3>
            <div class="demo-flow">
                <div class="demo-step">
                    <h4>Input: User Request</h4>
                    <div class="demo-code">
                        "Add user authentication with OAuth2 support to our app"
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step orchestrator">
                    <h4>Orchestrator: Decompose Task</h4>
                    <div class="demo-code">
                        Analyzing codebase...<br>
                        Subtasks:<br>
                        1. Add OAuth2 client library<br>
                        2. Update auth.py module<br>
                        3. Modify login.html template<br>
                        4. Add database migration<br>
                        5. Update tests
                    </div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-parallel">
                    <div class="demo-step small">Worker 1: library</div>
                    <div class="demo-step small">Worker 2: auth.py</div>
                    <div class="demo-step small">Worker 3: template</div>
                    <div class="demo-step small">Worker 4: migration</div>
                    <div class="demo-step small">Worker 5: tests</div>
                </div>
                <div class="demo-arrow">↓</div>
                <div class="demo-step">
                    <h4>Synthesize Results</h4>
                    <div class="demo-code">
                        ✓ All files updated<br>
                        ✓ Tests passing<br>
                        ✓ Ready for review
                    </div>
                </div>
            </div>
            <div class="demo-advantages">
                <h4>Advantages</h4>
                <ul>
                    <li>✅ Dynamic task decomposition</li>
                    <li>✅ Flexible to different inputs</li>
                    <li>✅ Handles complex, unpredictable tasks</li>
                </ul>
            </div>
        `
    },
    evaluator: {
        title: "Evaluator-Optimizer Demo 🔄",
        content: `
            <h3>Scenario: Literary Translation</h3>
            <div class="demo-flow">
                <div class="demo-loop">
                    <div class="demo-step">
                        <h4>Iteration 1: Generate</h4>
                        <div class="demo-code">
                            "The dawn breaks over the mountains"<br>
                            ↓ Translate<br>
                            "El amanecer rompe sobre las montañas"
                        </div>
                    </div>
                    <div class="demo-arrow">↓</div>
                    <div class="demo-step">
                        <h4>Evaluate</h4>
                        <div class="demo-code">
                            Score: 7/10<br>
                            Issues: "Rompe" is too literal, loses poetic nuance
                        </div>
                    </div>
                    <div class="demo-arrow">↓</div>
                    <div class="demo-step">
                        <h4>Iteration 2: Refine</h4>
                        <div class="demo-code">
                            "El alba despunta entre las montañas"<br>
                            Score: 9/10 ✓
                        </div>
                    </div>
                </div>
            </div>
            <div class="demo-advantages">
                <h4>Advantages</h4>
                <ul>
                    <li>✅ Higher quality output</li>
                    <li>✅ Handles nuanced tasks</li>
                    <li>✅ Continuous improvement</li>
                </ul>
            </div>
            <div class="demo-tradeoffs">
                <h4>Trade-offs</h4>
                <ul>
                    <li>⚠️ Higher latency (2-3 iterations)</li>
                    <li>⚠️ Higher cost (multiple LLM calls)</li>
                    <li>⚠️ Requires clear evaluation criteria</li>
                </ul>
            </div>
        `
    }
};

// Show Pattern Demo
function showPatternDemo(pattern) {
    const modal = document.getElementById('demo-modal');
    const demoContent = document.getElementById('demo-content');
    const demo = patternDemos[pattern];
    
    if (demo) {
        demoContent.innerHTML = `
            <h2>${demo.title}</h2>
            ${demo.content}
        `;
        modal.style.display = 'block';
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('demo-modal');
    modal.style.display = 'none';
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('demo-modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Smooth scroll for pattern navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe pattern cards
document.querySelectorAll('.pattern-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe principles
document.querySelectorAll('.principle').forEach(principle => {
    principle.style.opacity = '0';
    principle.style.transform = 'translateY(20px)';
    principle.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(principle);
});

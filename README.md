# AI Agent Patterns Showcase 🎭

> "The most successful implementations weren't using complex frameworks. Instead, they were building with simple, composable patterns."
> 
> — Anthropic, "Building Effective AI Agents"

## What is This?

An interactive showcase of **AI Agent architecture patterns** based on Anthropic's official guide and real-world implementations.

Learn the **5 proven workflow patterns** and **3 core principles** for building effective AI agents.

## 🎯 Five Workflow Patterns

### 1. **Prompt Chaining** 🔗
Decomposes a task into a sequence of steps.

**When to use**: Task can be cleanly decomposed into fixed subtasks

**Example**:
```
Generate marketing copy → Translate to Spanish → Review for brand consistency
```

### 2. **Routing** 🛤️
Classifies input and directs to specialized followup task.

**When to use**: Distinct categories that are better handled separately

**Example**:
```
Customer query → Classify (general/refund/technical) → Route to specialized process
```

### 3. **Parallelization** ⚡
LLMs work simultaneously and outputs are aggregated.

**When to use**: Subtasks can be parallelized for speed

**Variations**:
- **Sectioning**: Break task into independent subtasks
- **Voting**: Run same task multiple times for diverse outputs

### 4. **Orchestrator-Workers** 🎼
Central LLM breaks down tasks, delegates to workers, synthesizes results.

**When to use**: Can't predict subtasks needed (flexible, dynamic)

**Example**:
```
Complex coding task → Orchestrator breaks into files → Workers edit each file → Synthesize
```

### 5. **Evaluator-Optimizer** 🔄
One LLM generates response, another provides evaluation and feedback in a loop.

**When to use**: Clear evaluation criteria, iterative refinement adds value

**Example**:
```
Generate translation → Evaluate for nuance → Provide feedback → Refine → Repeat
```

## 📜 Three Core Principles

### 1. **Maintain Simplicity** ✂️
- Don't over-engineer
- Start with simple prompts
- Add complexity only when demonstrably improves outcomes

### 2. **Prioritize Transparency** 🔍
- Explicitly show agent's planning steps
- Make reasoning visible
- Users trust what they understand

### 3. **Craft ACI (Agent-Computer Interface)** 🛠️
- Thorough tool documentation
- Comprehensive testing
- Invest as much effort in ACI as in HCI
- "Poka-yoke" your tools (make them harder to misuse)

## 🏗️ Three-Layer Architecture (Agno Pattern)

```
┌─────────────────────────────────────────────┐
│         Control Plane (AgentOS UI)          │
│     Test, Monitor, Manage your agents       │
└─────────────────────┬───────────────────────┘
                      │
┌─────────────────────▼───────────────────────┐
│              Runtime (FastAPI)              │
│   Stateless, Horizontally Scalable          │
│   Per-User, Per-Session Isolation          │
└─────────────────────┬───────────────────────┘
                      │
┌─────────────────────▼───────────────────────┐
│               Framework                      │
│  Agents + Teams + Workflows                 │
│  Memory + Knowledge + Guardrails            │
│  100+ Integrations                          │
└─────────────────────────────────────────────┘
```

## 🎓 Interactive Demo

Open `index.html` in your browser to explore:
- ✅ Visual explanations of each pattern
- ✅ Interactive scenarios
- ✅ Code examples
- ✅ When to use each pattern

## 📚 Based On

**"Building Effective AI Agents"** by Anthropic
- Authors: Erik Schluntz, Barry Zhang
- Published: Dec 19, 2024
- 544 points on Hacker News
- Link: https://www.anthropic.com/engineering/building-effective-agents

**"Agno - Production-Grade AI Agent Runtime"**
- 19.4k stars on GitHub
- Link: https://github.com/agno-agi/agno

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/robertsong2019/ai-agent-patterns-showcase.git
cd ai-agent-patterns-showcase

# Open in browser (no build required)
open index.html
# or
python -m http.server 8000  # Then visit http://localhost:8000
```

## 🎯 Use Cases

### For Developers
- Understand when to use workflows vs agents
- Learn proven architecture patterns
- Implement simple, composable systems

### For Architects
- Design production-grade AI agent systems
- Choose the right pattern for each use case
- Build scalable and maintainable systems

### For Product Managers
- Evaluate AI agent capabilities
- Make build vs buy decisions
- Understand trade-offs (latency vs flexibility)

## 💡 Key Insights

### Workflows vs Agents

| Aspect | Workflows | Agents |
|--------|-----------|--------|
| **Control** | Predefined code paths | Dynamic model-driven |
| **Use Case** | Well-defined tasks | Open-ended problems |
| **Predictability** | High | Lower |
| **Flexibility** | Lower | High |
| **Cost/Latency** | Lower | Higher |

### When to Use Agents

- ✅ Open-ended problems
- ✅ Can't predict required steps
- ✅ Need flexibility and model-driven decision-making
- ⚠️ Trade-offs: Latency and cost for better task performance

## 🛠️ Implementation Examples

See the `examples/` directory for:
- **Python**: Basic implementations of each pattern
- **TypeScript**: Production-ready patterns
- **Jupyter Notebooks**: Interactive tutorials

## 📊 Comparison with Other Projects

| Project | Focus | Patterns | Production-Ready |
|---------|-------|----------|------------------|
| **This Project** | Education | 5 patterns + 3 principles | ❌ Demo only |
| **agent-role-orchestrator** | CEO/Manager/Worker | Hierarchical roles | ✅ 55 tests |
| **Agno** | Production runtime | Full stack | ✅ 19.4k stars |
| **LangGraph** | Workflow graphs | Graph-based workflows | ✅ Production |

## 🤝 Related Projects

- [agent-role-orchestrator](https://github.com/robertsong2019/agent-role-orchestrator) - Role-based agent collaboration
- [AI Agent Trust Meter](https://github.com/robertsong2019/ai-agent-trust-meter) - Trust dynamics in agent systems
- [holographic-memory-viz](https://github.com/robertsong2019/holographic-memory-viz) - Memory architecture visualization
- [ace-loop-viz](https://github.com/robertsong2019/ace-loop-viz) - Self-learning loop visualization

## 📄 License

MIT License

## 🙏 Acknowledgments

- **Anthropic** for the excellent guide "Building Effective AI Agents"
- **Agno** for the production-grade architecture reference
- **Microsoft** for the EdgeAI for Beginners course

---

**Remember**: In AI Agent systems, simplicity > complexity. Start with simple patterns, add complexity only when needed.

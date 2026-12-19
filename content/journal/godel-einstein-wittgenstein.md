---
title: Gödel, Einstein, and Wittgenstein: Another Eternal Golden Braid
date: 12/28/2025
---

**Some disclaimers before we begin:**

- I'm not a philosopher nor a physicist. I'm super fascinated by these topics especially as of late, and thought it would be fun to jot down some of my reflections after doing some reading.
- I'm open to corrections, pushback and feedback! Feel free to reach out to me on the links provided on my website.
- This is a work in progress. I'll likely update this entry as I gather more thoughts and references, and learn more about the topics discussed herein.

**Introduction**

AGI (artificial general intelligence) is, other than being a buzzword, a concept that has been debated for a very long time. While it's definition may vary, for this entry, I will be using Wikipedia's definition for AGI:

```
Artificial general intelligence–sometimes called human‑level AI—
is a hypothetical type of artificial intelligence
that would match or surpass human capabilities across virtually all cognitive tasks.
```

There's a lot of discussion around what AGI is and whether or not it's achievable. One argument I've seem a lot more often recently is that AGI is impossible due to Gödel's incompleteness theorems, which state two main things about formal systems:

- Any sufficiently powerful formal system is either incomplete or inconsistent.
- No consistent formal system can prove its own consistency.

**I. Gödel's Incompleteness Theorems**

Let's focus on the first theorem for now, and take a small step back. If you're anything like me you're probably asking, 'well what does completeness even mean?' A formal system is considered complete if every statement that is true within the system can be proven using the rules and axioms of the system. In other words, if a statement is true, there exists a proof for it within the system. Conversely, a formal system is incomplete if there are true statements that cannot be proven within the system. Gödel's first incompleteness theorem states that in any sufficiently powerful formal system (specifically, one capable of handling arithmetic), there will always be true statements that cannot be proven within that system. Gödel demonstrated this with one single statement:

```
'This statement is not provable within this system.'
```

If the system could prove this statement, it would lead to a contradiction, as the statement asserts that it is not provable. On the other hand, if the system cannot prove the statement, then it is indeed true, but unprovable within the system. This self-referential nature of Gödel's statement highlights the inherent limitations of formal systems. A simple liar's paradox is all you need to break such a system.

Now, how does this relate to AGI? The argument goes that if we were to create an AGI based on a formal system (like a set of rules or algorithms), it would inevitably be subject to Gödel's incompleteness theorems. This means that there would always be true statements that the AGI cannot prove or understand, leading to limitations in its intelligence and capabilities.

This argument seems pretty sound. However, with caveats. For one, Gödel's theorems are limited within the context of formal systems through which mathematical logic and reasoning is expressed. More specifically, the theorems are limited to *provability* within a formal system, as opposed to probabilistic inferences that drive AI. It's unclear whether or not intelligence itself is limited within these constraints. Moreover, it is also unclear whether the knowledge space that AGI, and even our own intelligence operates within the logical constraints of these theorems.  

All this said, provability is still a form of knowledge, and if there are true statements that cannot be proven within a system, then it follows that there are limits to what can be known within that system. Moreover, some other philosophical frameworks consider informal systems to be a perfectly valid form of logical reasoning. It is not that these arguments surrounding Gödel's theorems and AGI are necessarily wrong, but rather that they are not painting the full picture. There are many other factors to consider and as such we need to turn to other supporting theories to get a more holistic understanding.

**II. Einsteinian Incompleteness**

In the realm of quantum mechanics, Einstein famously argued that quantum mechanics was incomplete because it could not provide a deterministic description of physical reality. Incompleteness in this context refers to a mapping between mathematical formalism and the underlying physical reality. Einstein's argument suggests that there are aspects of reality that cannot be fully captured by the mathematical framework of quantum mechanics, leading to an incomplete understanding of the physical world. While this argument is different from Gödel's incompleteness theorems, it shares a similar theme of limitations in knowledge and understanding. Perhaps there were very thoughtful discussions between them during their walks in Princeton~

But then with respect to AGI there's an important caveat to consider here as well. Einstein's incompleteness argument is based on the representability of physical reality within the framework of the quantum wavefunction. Artificial general intelligence operates within the realm of matrices, vectors and algorithms. Can one really draw a parallel between the two? While it may be unclear, this can be explored mathematically. An AGI system (whether it uses a classical or quantum computer) can be represented as a discrete system of states and transitions. A state can be seen as a vector ($\mathbb{R}^d$) representation of a piece of real world information, and transitions can be seen as functions ($f: \mathbb{R}^{d_1} \rightarrow \mathbb{R}^{d_2}$) that map one state to another. Now, we can ask, how many such representations can exist in theory?

For the sake of simplicitly, we can reduce this to the question of how many such functions, $f: \mathbb{R}^{d_1} \rightarrow \mathbb{R}^{d_2}$ can exist in theory? This is uncountably infinite, but more specifically:

$$c = 2^{\aleph_0}$$

Where $\aleph_0$ is the cardinality of the set of natural numbers (i.e. countably infinite).

Let's compare this to the size of everything representable by the wavefunction, $\psi$. The wavefunction is a mathematical description of the quantum state of a system, and it can be represented as a vector in a complex Hilbert space. The size can therefore be represented as:

$$d = |\psi: \mathbb{R^n} \rightarrow \mathbb{C}|$$

$$=|L^2(\mathbb{R^n})|$$

$$\geqq 2^{c}$$

Where $L^2(\mathbb{R^n})$ is the space of square-integrable functions over $n$-dimensional real space. In other words the size of every function such that:

$$\int_{\mathbb{R^n}} |\psi(x)|^2 dx < \infty$$

This means that the size of everything representable by the wavefunction is strictly larger than the size of everything representable by an AGI system. Therefore, if Einstein's incompleteness argument holds, then AGI systems are also incomplete in the sense that there are aspects of physical reality that cannot be fully captured by the mathematical framework of AGI systems.

Finally, let's revisit Gödel's incompleteness theorems in the context of Wittgenstein's perspectives on proof.

**III. Wittgenstein's Perspectives on Proof**

Wittgenstein had a unique perspective on proof and logical reasoning. In the eyes of Wittgenstein, a proof is not just a formal sequence of logical steps, but rather a social practice that is embedded in a particular context. He argued that the meaning of a proof is not determined solely by its formal structure, but also by the way it is used and understood within a community of practitioners. To provide a quote:

```
proof is an ‘instrument of language’.
```

This perspective challenges the traditional view of proof as a purely formal and objective process. Instead, Wittgenstein emphasizes the importance of context, interpretation, and social interaction in shaping our understanding of proofs. Under this framework, one can see language, or any expression of thought, as a logical system that encompasses the formal systems discussed by Gödel and Einstein. Another thing is that communicated logic, regardless of whether it's a rigorous formal system, is still a system that encompasses arithmetic, therefore satisfying the requirements for Gödel's incompleteness theorems to apply.

Therefore, through the lens of Wittgenstein and a synthesis through Gödel's theorem, communication itself is an incomplete logical system. And the logical domain through which an AGI operates and reasons, no matter how complex, can also be seen as inherently incomplete.

**Conclusion**

Bringing this all together, we can see that there are multiple perspectives that suggest inherent limitations in knowledge and understanding. Gödel's incompleteness theorems highlight the limitations of formal systems, Einstein's incompleteness argument points to the limitations of mathematical frameworks in capturing physical reality, and Wittgenstein's perspectives bridge the incompleteness of formal systems to more abstract domains of reasoning. However, while this all provides strong evidence of logical limitations to AGI, to quote the final lines of Einstein's famous paper with Podolsky and Rosen:

```
While we have thus shown that the wave function
does not provide a complete description of the physical reality,
we left open the question of whether or not such a description exists.
We believe, however, that such a theory is possible.
```

Similarly, computational representations of reality may also be inherently incomplete as is, but it is still left open whether or not a more complete representation exists. Besides, even if there are none, and AGI is in fact definitively incomplete, that doesn't mean they haven't been insanely helpful tools regardless~

**References**

- Wikipedia. Artificial general intelligence. In Wikipedia, The Free Encyclopedia. [[Link](https://en.wikipedia.org/wiki/Artificial_general_intelligence)]
- Matt Fleetwood, Gödel’s Incompleteness Theorem and the Limits of AI, Medium (2023) [[Link](https://medium.com/@mattfleetwood/g%C3%B6dels-incompleteness-theorem-and-the-limits-of-ai-17755a4bf5eb)]
- Raatikainen, Panu, "Gödel's Incompleteness Theorems", The Stanford Encyclopedia of Philosophy (Winter 2025 Edition), Edward N. Zalta & Uri Nodelman (eds.). [[Link](https://plato.stanford.edu/archives/win2025/entries/goedel-incompleteness/)]
- Einstein, A., Podolsky, B., & Rosen, N. (1935). Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?. Phys. Rev., 47, 777–780. [[Link](https://cds.cern.ch/record/405662/files/PhysRev.47.777.pdf)]
- Sorin Bangu, Wittgenstein on Proof and Concept-Formation, The Philosophical Quarterly, Volume 75, Issue 1, January 2025, Pages 1–20. [[Link](https://doi.org/10.1093/pq/pqad111)]

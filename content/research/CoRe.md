---
title: Recurrent Modular Structure in Spiking Neural Network Reinforcement Learning
venue:
  - Under Review
image: assets/CoRe.mp4
imageAlt: CoRe
interests: [Computational Neuroscience, Scalable Graph Algorithms]
---

**Vikram Ramavarapu**, [Himanshu Udupi](https://www.linkedin.com/in/hudupi2/), [Ashish Gautam](https://www.ornl.gov/staff-profile/ashish-gautam)
*Under Review* [[Preprint](https://arxiv.org/abs/2611.14262)]

<a href="https://vikramramavarapu.org/CoRe/#race-lunarlander-nlif-cols_partial_race_e" class="btn btn-primary">🧠 Viz</a>
<a href="https://github.com/vikramr2/CoRe" class="btn btn-primary">💻 Code</a>

Generally when we talk about structures in our brain we think of modular cortical columns with recurrently firing neurons that take smaller subfunctions of a cognitive task. The issue is that while Spiking Neural Networks (SNN) are supposedly intent on replicating biology through synapses thar potentiate and depress upon learning, and neurons that, well... spike, SNNs are largely arranged in feed-forward layers and are trained using backpropagation through time (BPTT) with surrogate gradients. Even layer-like hierarchies such as V1–V4 are made of recurrent modules whose synapses learn locally, something feed-forward layers can't replicate.

As such, we make the following contributions:

- A suite of ***Community Recurrent (CoRe) SNNs***. Spiking activity becomes a walk between communities, and the agent takes whichever action the walk reaches.
- ***Map-STDP***: a local, three-factor learning rule that encourages communities to form during learning and makes the network’s spike activity more compressible, lowering description length during learning.
- A comparison of ***modularity regimes***: dynamic (learned with Map-STDP), partial (stochastic block model initialization), and full (sealed communities).
- ***Drop-in actors***: swapping CoRe into a TD-STDP actor-critic in place of the feed-forward actor improves final return on CartPole (+25 to +45) and LunarLander (+36 to +41), and matches it on Acrobot.

Some classic ideas came back here: Hinton and van Camp’s case that good networks have short description lengths, and Kohonen’s self-organizing maps. We see CoRe as a starting point: a modular base that other architectures can plug into. I’m excited to see where this direction goes!

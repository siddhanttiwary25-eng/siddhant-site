---
title: How I lost 22 million imaginary points to a robot
date: 2026-12-21
summary: 'Why I built a referee for trading strategies.'
references:
  - Karl Popper, Conjectures and Refutations (1963)
  - David Bailey, Jonathan Borwein, Marcos López de Prado and Qiji Jim Zhu, “Pseudo-Mathematics and Financial Charlatanism” (2014)
---

Anyone who has spent more than ten minutes around trading content online has met the guy with the screenshot, the one whose account is up some ungodly percentage and who would love to tell you how he did it (for a small monthly fee, of course). The annoying part is that there’s no good way to check, because a screenshot can be faked, and a backtest, which is where you run a strategy on old prices to see how it would have done, can be tweaked over and over until it looks like genius. So in November I spent a week building Strategy League, which is basically a sports league where the teams are trading strategies and the referee is a piece of code that nobody gets to argue with.

Karl Popper argued in *Conjectures and Refutations* that a theory only counts as scientific if it sticks its neck out and says something that could turn out to be wrong, and a backtest does pretty much the opposite, since it already knows how the story ends. There’s even a 2014 paper with the wonderful title “Pseudo-Mathematics and Financial Charlatanism” showing that if you try enough versions of a strategy on the same old data, you’ll eventually find one that looks great by pure luck. In the league you write your rules down and they get locked with a fingerprint that changes if you touch even one number, and your record only starts counting after that, on prices nobody has seen yet.

What humbled me was the betting. People can take a side on whether a strategy will go up or beat another one (with play points, so nobody’s rent is involved), which means somebody has to set the prices, and that somebody is the house, also known as me. I tested it by simulating 45 days of bets and letting a few bots loose on it, and my first simple version lost 439,000 points. Then came a bot whose entire personality was pushing the price up and buying back the other side, and against one version of my pricing it walked away with 22.4 million, which is the kind of loss you only want to have when the points are imaginary.

I fixed it by charging every order for the price it moves along the way, and by leaning the prices whenever too many people pile onto one side, and the house that kept getting robbed finished the same 45 days about 276,000 points ahead. I should admit that the simulation assumes a steady stream of casual bettors who don’t exist yet, so for now I’m a guy on the internet with a really good-looking backtest, which (I’m aware) is exactly who I was complaining about at the start. I made [a short film](/creative#strategy-league) about how it all works, and the only fair thing left to do is put it in front of real people and let them try to rob me too.

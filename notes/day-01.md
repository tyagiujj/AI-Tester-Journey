# Day 1: AI Basics

## 1. What is AI?
AI means making a computer do work that normally needs human thinking.
The simplest way is to write rules, but a rule-based program only knows the rules we wrote.

Example (`watchman.js`): the rule allows "Rahul", but it stops "rahul" because the text is not exactly the same.

## 2. What is Machine Learning (ML)?
In ML, we do not write every rule. The computer learns from examples, called **training data**.

Example (`ml.js`): the program called a 2 kg dog a cat because it had never seen a small dog. We added one example and the answer became correct, without changing the logic.

## 3. What is an LLM?
LLM means Large Language Model. It learns from a huge amount of text and builds an answer by predicting the next small piece of text (a token), again and again.

Examples: the models behind ChatGPT and Claude. `llm.js` is a very small demo that only counts next words.

## 4. What is a hallucination?
A hallucination is when an LLM gives a wrong answer but sounds confident. It predicts what sounds likely, which is not always true.

## 5. How is testing AI different?
An AI can give the same correct answer in different words, so an exact text match can fail a correct answer. We should check whether the meaning and facts are correct.

Example (`bot-test.js`): checking only for "5-7 days" is also weak, because "Refund will **not** come in 5-7 days" would still pass.

## Interview Questions

**Q1. What is the difference between AI and ML?**
AI is the bigger field. ML is a part of AI where the computer learns from data instead of only following written rules.

**Q2. What is an LLM?**
It is a model trained on a large amount of text. It generates answers by predicting the next token.

**Q3. Why can an ML model give a wrong answer even when the code is correct?**
Its training data may be missing cases or may contain wrong examples.

**Q4. What is a hallucination?**
It is a false answer that the AI presents as if it were true.

**Q5. Why is an exact match not enough for testing a chatbot?**
Many different sentences can be correct. We need to check the meaning and facts.

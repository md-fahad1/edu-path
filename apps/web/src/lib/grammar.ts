
export type Rule = {
  title: string;
  note: string;
  examples: [from: string, to: string][];
};

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  rules: Rule[];
  practice: { q: string; a: string }[];
};

export const TOPICS: Topic[] = [

  // =====================================================
  // 1. CHANGING SENTENCES
  // =====================================================

  {
    slug: 'changing-sentences',
    title: 'Changing Sentences',
    summary: 'অর্থের কোনো পরিবর্তন না করে একটি বাক্যকে অন্য ধরনের বাক্যে পরিবর্তন করার নিয়ম।',

    rules: [

      // AFFIRMATIVE TO NEGATIVE

      {
        title: '1. Affirmative to Negative (Only)',

        note: `
Only থাকলে বাক্যের অর্থ অনুযায়ী পরিবর্তন করতে হয়।

১. ব্যক্তি বা ব্যক্তির নাম হলে: Only → None but
২. বস্তু হলে: Only → Nothing but
৩. সংখ্যা বা বয়স হলে: Only → Not more than

মনে রাখবে: বাক্যের অর্থ যেন একই থাকে।
        `,

        examples: [
          ['Only Allah can help us.', 'None but Allah can help us.'],
          ['Only Rahim can do the work.', 'None but Rahim can do the work.'],
          ['He has only a pen.', 'He has nothing but a pen.'],
          ['He is only ten years old.', 'He is not more than ten years old.'],
          ['The box contains only books.', 'The box contains nothing but books.'],
        ],
      },

      {
        title: '2. Affirmative to Negative (Must)',

        note: `
Must থাকলে সাধারণত Cannot but + verb ব্যবহার করা হয়।

Structure:
Subject + must + V1
→ Subject + cannot but + V1

Cannot help ব্যবহার করলে verb-এর সঙ্গে ing বসে।
        `,

        examples: [
          ['We must obey our parents.', 'We cannot but obey our parents.'],
          ['You must respect your teachers.', 'You cannot but respect your teachers.'],
          ['We must love our country.', 'We cannot but love our country.'],
          ['I must attend the meeting.', 'I cannot but attend the meeting.'],
        ],
      },

      {
        title: '3. Affirmative to Negative (Always)',

        note: `
Always-কে Never দিয়ে পরিবর্তন করতে হয়।
তবে মূল verb বা বক্তব্যের বিপরীত শব্দ ব্যবহার করতে হবে।

Always + positive verb
→ Never + opposite verb

শুধু Always-কে Never করলেই হবে না। Verb-এর অর্থও বিপরীত করতে হবে।
        `,

        examples: [
          ['He always tells the truth.', 'He never tells a lie.'],
          ['He always remembers me.', 'He never forgets me.'],
          ['She always helps the poor.', 'She never neglects the poor.'],
          ['He always comes early.', 'He never comes late.'],
        ],
      },

      {
        title: '4. Affirmative to Negative (Every)',

        note: `
Every থাকলে অনেক ক্ষেত্রে There is no ... but ব্যবহার করা যায়।

Structure:
Every + singular noun + verb
→ There is no + singular noun + but + verb

এখানে but অর্থ ছাড়া / যে ... না, এমন নয়।
        `,

        examples: [
          [
            'Every mother loves her child.',
            'There is no mother but loves her child.'
          ],
          [
            'Every student wants to pass.',
            'There is no student but wants to pass.'
          ],
          [
            'Every man must die.',
            'There is no man but must die.'
          ],
        ],
      },

      {
        title: '5. Affirmative to Negative (Both...and)',

        note: `
Both ... and থাকলে Not only ... but also ব্যবহার করা হয়।

Structure:
Both A and B
→ Not only A but also B

Subject ও verb-এর agreement ঠিক রাখতে হবে।
        `,

        examples: [
          [
            'Both Rina and Mina were present.',
            'Not only Rina but also Mina was present.'
          ],
          [
            'Both Rahim and Karim are intelligent.',
            'Not only Rahim but also Karim is intelligent.'
          ],
          [
            'Both the teacher and the students were happy.',
            'Not only the teacher but also the students were happy.'
          ],
        ],
      },

      {
        title: '6. Affirmative to Negative (Too...to)',

        note: `
Too ... to থাকলে So ... that + cannot / could not ব্যবহার করা হয়।

Structure:
Subject + be + too + adjective + to + V1
→ Subject + be + so + adjective + that + subject + cannot + V1

Past tense হলে could not ব্যবহার করবে।
        `,

        examples: [
          [
            'He is too weak to walk.',
            'He is so weak that he cannot walk.'
          ],
          [
            'The boy is too young to go to school.',
            'The boy is so young that he cannot go to school.'
          ],
          [
            'He was too tired to work.',
            'He was so tired that he could not work.'
          ],
          [
            'The tea is too hot to drink.',
            'The tea is so hot that it cannot be drunk.'
          ],
        ],
      },

      {
        title: '7. Affirmative to Negative (As soon as)',

        note: `
As soon as-এর পরিবর্তে No sooner had ... than ব্যবহার করা যায়।

Structure:
As soon as + Subject + V2, Subject + V2
→ No sooner had + Subject + V3 + than + Subject + V2

মনে রাখবে:
No sooner-এর পরে had বসে।
প্রথম অংশে verb-এর past participle (V3) বসে।
        `,

        examples: [
          [
            'As soon as the thief saw the police, he ran away.',
            'No sooner had the thief seen the police than he ran away.'
          ],
          [
            'As soon as I reached the station, the train left.',
            'No sooner had I reached the station than the train left.'
          ],
          [
            'As soon as the teacher entered, the students stood up.',
            'No sooner had the teacher entered than the students stood up.'
          ],
        ],
      },

      {
        title: '8. Affirmative to Negative (Must / Need / Have to)',

        note: `
কোনো কাজ না করে উপায় নেই বোঝালে Cannot but বা Cannot help ব্যবহার করা যায়।

Structure:
Cannot but + V1
Cannot help + V-ing

দুটির অর্থ কাছাকাছি হলেও বাক্যের গঠন আলাদা।
        `,

        examples: [
          [
            'I cannot but laugh.',
            'I cannot help laughing.'
          ],
          [
            'We cannot but admire him.',
            'We cannot help admiring him.'
          ],
          [
            'He cannot but accept the offer.',
            'He cannot help accepting the offer.'
          ],
        ],
      },

      // ASSERTIVE TO INTERROGATIVE

      {
        title: '9. Assertive to Interrogative (Positive Sentence)',

        note: `
Positive Assertive Sentence-কে Negative Interrogative করতে হয়।

Structure:
Subject + auxiliary verb
→ Auxiliary verb + not + subject?

Auxiliary verb না থাকলে do / does / did ব্যবহার করবে।
        `,

        examples: [
          ['He is honest.', `Isn't he honest?`],
          ['She can swim.', `Can't she swim?`],
          ['He plays football.', `Doesn't he play football?`],
          ['They went to school.', `Didn't they go to school?`],
          ['You are happy.', `Aren't you happy?`],
        ],
      },

      {
        title: '10. Assertive to Interrogative (Negative Sentence)',

        note: `
Negative Assertive Sentence-কে Positive Interrogative করতে হয়।

Not বাদ দিয়ে প্রশ্নবোধক বাক্য তৈরি করবে।
        `,

        examples: [
          ['He is not dishonest.', 'Is he dishonest?'],
          ['Nobody likes a liar.', 'Who likes a liar?'],
          ['Nothing is impossible.', 'Is anything impossible?'],
          ['I never tell a lie.', 'Do I ever tell a lie?'],
        ],
      },

      {
        title: '11. Everybody / Everyone to Interrogative',

        note: `
Everybody / Everyone থাকলে অনেক ক্ষেত্রে Who doesn't ব্যবহার করা হয়।

Structure:
Everybody + positive verb
→ Who does not + V1?

এটি rhetorical question অর্থাৎ প্রশ্নের মাধ্যমে জোরালো বক্তব্য প্রকাশ করে।
        `,

        examples: [
          [
            'Everybody loves flowers.',
            "Who doesn't love flowers?",
          ],
          [
            'Everyone wants to be happy.',
            "Who doesn't want to be happy?",
          ],
          [
            'Everybody respects an honest man.',
            "Who doesn't respect an honest man?",
          ],
        ],
      },

      // EXCLAMATORY TO ASSERTIVE

      {
        title: '12. Exclamatory to Assertive (What a / What an)',

        note: `
What a / What an দিয়ে শুরু হওয়া বাক্যকে Assertive করতে:

What a/an + adjective + noun + subject + verb!
→ Subject + verb + a/an + very + adjective + noun.

শেষে full stop বসবে।
        `,

        examples: [
          ['What a beautiful flower it is!', 'It is a very beautiful flower.'],
          ['What a nice bird it is!', 'It is a very nice bird.'],
          ['What an interesting story it is!', 'It is a very interesting story.'],
          ['What a clever boy he is!', 'He is a very clever boy.'],
        ],
      },

      {
        title: '13. Exclamatory to Assertive (How)',

        note: `
How দিয়ে শুরু হলে How বাদ দিয়ে Very বসাতে হয়।

Structure:
How + adjective/adverb + subject + verb!
→ Subject + verb + very + adjective/adverb.
        `,

        examples: [
          ['How beautiful the flower is!', 'The flower is very beautiful.'],
          ['How sweetly the bird sings!', 'The bird sings very sweetly.'],
          ['How intelligent he is!', 'He is very intelligent.'],
          ['How fast the boy runs!', 'The boy runs very fast.'],
        ],
      },

      {
        title: '14. Exclamatory to Assertive (Alas / Hurrah)',

        note: `
আনন্দ প্রকাশ করতে Hurrah-এর পরিবর্তে It is a matter of great joy ব্যবহার করা যায়।

দুঃখ প্রকাশ করতে Alas-এর পরিবর্তে It is a matter of great sorrow ব্যবহার করা যায়।
        `,

        examples: [
          [
            'Hurrah! We have won the match.',
            'It is a matter of great joy that we have won the match.'
          ],
          [
            'Alas! He is dead.',
            'It is a matter of great sorrow that he is dead.'
          ],
          [
            'Hurrah! I have passed the examination.',
            'It is a matter of great joy that I have passed the examination.'
          ],
        ],
      },

      {
        title: '15. Exclamatory to Assertive (Wish)',

        note: `
কোনো অপূর্ণ ইচ্ছা প্রকাশ করলে If / Had দিয়ে শুরু হওয়া বাক্যকে I wish দিয়ে প্রকাশ করা যায়।

এখানে অর্থ ও tense ঠিক রাখতে হবে।
        `,

        examples: [
          ['If I were a king!', 'I wish I were a king.'],
          ['If I could fly!', 'I wish I could fly.'],
          ['Had I the wings of a bird!', 'I wish I had the wings of a bird.'],
        ],
      },

      // DEGREE

      {
        title: '16. Superlative to Comparative',

        note: `
Superlative Degree-তে the best / the tallest / the most beautiful থাকলে Comparative করতে:

Subject + verb + the + superlative
→ Subject + verb + comparative + than any other + singular noun.

একটি দলের মধ্যে একজনকে বোঝালে এই নিয়ম ব্যবহার হয়।
        `,

        examples: [
          [
            'Rafi is the best boy in the class.',
            'Rafi is better than any other boy in the class.'
          ],
          [
            'Dhaka is the largest city in Bangladesh.',
            'Dhaka is larger than any other city in Bangladesh.'
          ],
          [
            'Mount Everest is the highest mountain in the world.',
            'Mount Everest is higher than any other mountain in the world.'
          ],
        ],
      },

      {
        title: '17. Superlative to Positive',

        note: `
Structure:
Subject + be + the best + noun
→ No other + noun + be + as + positive adjective + as + subject.

এখানে Superlative-এর adjective-কে Positive করতে হবে।
        `,

        examples: [
          [
            'Rafi is the best boy in the class.',
            'No other boy in the class is as good as Rafi.'
          ],
          [
            'Dhaka is the largest city in Bangladesh.',
            'No other city in Bangladesh is as large as Dhaka.'
          ],
          [
            'Karim is the tallest boy in the class.',
            'No other boy in the class is as tall as Karim.'
          ],
        ],
      },

      {
        title: '18. Comparative to Superlative',

        note: `
Comparative Degree-তে than any other থাকলে Superlative করতে:

Comparative + than any other
→ the + Superlative.

        `,

        examples: [
          [
            'Rafi is better than any other boy in the class.',
            'Rafi is the best boy in the class.'
          ],
          [
            'Dhaka is larger than any other city in Bangladesh.',
            'Dhaka is the largest city in Bangladesh.'
          ],
          [
            'Gold is more precious than any other metal.',
            'Gold is the most precious metal.'
          ],
        ],
      },

      {
        title: '19. Comparative to Positive',

        note: `
Comparative-এর than any other অংশকে No other দিয়ে পরিবর্তন করতে হয়।

Structure:
A + comparative + than any other B
→ No other B + positive adjective + as + A.

        `,

        examples: [
          [
            'Rafi is better than any other boy in the class.',
            'No other boy in the class is as good as Rafi.'
          ],
          [
            'Gold is more precious than any other metal.',
            'No other metal is as precious as gold.'
          ],
          [
            'The Padma is longer than any other river in Bangladesh.',
            'No other river in Bangladesh is as long as the Padma.'
          ],
        ],
      },

      {
        title: '20. Positive to Comparative',

        note: `
Positive Degree-তে No other থাকলে Comparative করতে:

No other + noun + as + adjective + as
→ Subject + comparative + than any other + noun.
        `,

        examples: [
          [
            'No other boy in the class is as tall as Rafi.',
            'Rafi is taller than any other boy in the class.'
          ],
          [
            'No other metal is as useful as iron.',
            'Iron is more useful than any other metal.'
          ],
          [
            'No other city in Bangladesh is as large as Dhaka.',
            'Dhaka is larger than any other city in Bangladesh.'
          ],
        ],
      },

      {
        title: '21. One of the + Superlative',

        note: `
One of the থাকলে Comparative-এ than most other ব্যবহার করা হয়।

Positive করতে Very few + plural noun ব্যবহার করতে হয়।

Structure:
One of the best boys
→ Better than most other boys
→ Very few boys are as good as him.
        `,

        examples: [
          [
            'Rafi is one of the best boys in the class.',
            'Rafi is better than most other boys in the class.'
          ],
          [
            'Dhaka is one of the biggest cities in Bangladesh.',
            'Dhaka is bigger than most other cities in Bangladesh.'
          ],
          [
            'Very few boys in the class are as good as Rafi.',
            'Rafi is better than most other boys in the class.'
          ],
        ],
      },

      // IMPERATIVE AND OPTATIVE

      {
        title: '22. Imperative to Assertive',

        note: `
Imperative Sentence-এ আদেশ, অনুরোধ বা উপদেশ থাকে।

Please / Kindly থাকলে You are requested to ব্যবহার করা যায়।

Don't থাকলে You are advised not to ব্যবহার করা যায়।

Let us থাকলে We should ব্যবহার করা যায়।
        `,

        examples: [
          [
            'Please help me.',
            'You are requested to help me.'
          ],
          [
            'Do not waste your time.',
            'You are advised not to waste your time.'
          ],
          [
            'Respect your parents.',
            'You should respect your parents.'
          ],
          [
            'Let us play football.',
            'We should play football.'
          ],
        ],
      },

      {
        title: '23. Optative to Assertive',

        note: `
May দিয়ে শুরু হওয়া Optative Sentence-কে Assertive করতে:

May + subject + verb
→ I wish that + subject + may + verb.

আশীর্বাদ বা প্রার্থনার অর্থ বজায় রাখতে হবে।
        `,

        examples: [
          [
            'May you live long!',
            'I wish that you may live long.'
          ],
          [
            'May Allah bless you!',
            'I pray that Allah may bless you.'
          ],
          [
            'May you succeed in life!',
            'I wish that you may succeed in life.'
          ],
        ],
      },

    ],

    practice: [
      { q: 'Only he can do this. (Negative)', a: 'None but he can do this.' },
      { q: 'We must love our country. (Negative)', a: 'We cannot but love our country.' },
      { q: 'He always tells the truth. (Negative)', a: 'He never tells a lie.' },
      { q: 'Everybody loves flowers. (Interrogative)', a: "Who doesn't love flowers?" },
      { q: 'Nobody likes a liar. (Interrogative)', a: 'Who likes a liar?' },
      { q: 'What a fine day it is! (Assertive)', a: 'It is a very fine day.' },
      { q: 'How beautiful the flower is! (Assertive)', a: 'The flower is very beautiful.' },
      { q: 'He is too old to run. (Negative)', a: 'He is so old that he cannot run.' },
      { q: 'As soon as he saw me, he ran away. (Negative)', a: 'No sooner had he seen me than he ran away.' },
      { q: 'Iron is the most useful metal. (Comparative)', a: 'Iron is more useful than any other metal.' },
      { q: 'Rafi is better than any other boy in the class. (Superlative)', a: 'Rafi is the best boy in the class.' },
      { q: 'No other boy is as tall as Rafi. (Comparative)', a: 'Rafi is taller than any other boy.' },
      { q: 'Please open the door. (Assertive)', a: 'You are requested to open the door.' },
      { q: 'May you be happy! (Assertive)', a: 'I wish that you may be happy.' },
    ],
  },


  // =====================================================
  // 2. SIMPLE, COMPLEX AND COMPOUND
  // =====================================================

  {
    slug: 'simple-complex-compound',
    title: 'Simple, Complex & Compound',
    summary: 'একটি বাক্যকে Simple, Complex ও Compound Sentence-এ পরিবর্তন করার সহজ নিয়ম।',

    rules: [

      {
        title: '1. তিন ধরনের Sentence চেনার নিয়ম',

        note: `
Simple Sentence:
একটি Principal Clause থাকে। সাধারণত একটি finite verb থাকে।

Complex Sentence:
একটি Principal Clause এবং অন্তত একটি Subordinate Clause থাকে।

Compound Sentence:
দুই বা তার বেশি Independent Clause থাকে। এগুলো and, but, or, so ইত্যাদি দিয়ে যুক্ত হয়।

মনে রাখবে:
Simple = একটি মূল clause
Complex = Main clause + Dependent clause
Compound = Independent clause + Independent clause
        `,

        examples: [
          [
            'Being ill, he could not attend school. (Simple)',
            'As he was ill, he could not attend school. (Complex)'
          ],
          [
            'He worked hard and succeeded. (Simple)',
            'He worked hard, so he succeeded. (Compound)'
          ],
          [
            'Although he is poor, he is honest. (Complex)',
            'He is poor, but he is honest. (Compound)'
          ],
        ],
      },

      {
        title: '2. Simple to Complex (Being / Because of)',

        note: `
Simple Sentence-এ Being / Because of থাকলে Complex করতে:

Being + adjective / noun
→ As / Since / Because + subject + verb.

Because of + noun
→ Because + subject + verb.

        `,

        examples: [
          [
            'Being ill, he could not attend school.',
            'As he was ill, he could not attend school.'
          ],
          [
            'Being poor, he could not buy a car.',
            'As he was poor, he could not buy a car.'
          ],
          [
            'Because of his illness, he missed the class.',
            'Because he was ill, he missed the class.'
          ],
          [
            'Due to heavy rain, the match was cancelled.',
            'As it rained heavily, the match was cancelled.'
          ],
        ],
      },

      {
        title: '3. Simple to Complex (In spite of / Despite)',

        note: `
In spite of / Despite থাকলে Complex করতে:

In spite of / Despite + noun / V-ing
→ Though / Although + subject + verb.

অর্থ: যদিও / তা সত্ত্বেও।
        `,

        examples: [
          [
            'In spite of being poor, he is happy.',
            'Though he is poor, he is happy.'
          ],
          [
            'Despite working hard, he failed.',
            'Although he worked hard, he failed.'
          ],
          [
            'In spite of his illness, he attended school.',
            'Though he was ill, he attended school.'
          ],
        ],
      },

      {
        title: '4. Simple to Complex (Too...to)',

        note: `
Too ... to থাকলে Complex করতে:

Too + adjective + to + V1
→ So + adjective + that + subject + cannot / could not + V1.

Present হলে cannot এবং Past হলে could not ব্যবহার করবে।
        `,

        examples: [
          [
            'He is too weak to walk.',
            'He is so weak that he cannot walk.'
          ],
          [
            'The boy is too young to understand it.',
            'The boy is so young that he cannot understand it.'
          ],
          [
            'He was too tired to continue.',
            'He was so tired that he could not continue.'
          ],
        ],
      },

      {
        title: '5. Simple to Complex (Enough to)',

        note: `
Enough to থাকলে Complex করতে:

Adjective + enough + to + V1
→ So + adjective + that + subject + can / could + V1.

Enough-এর আগে adjective বসে।
        `,

        examples: [
          [
            'He is strong enough to carry the box.',
            'He is so strong that he can carry the box.'
          ],
          [
            'The boy is old enough to go to school.',
            'The boy is so old that he can go to school.'
          ],
          [
            'He was clever enough to solve the problem.',
            'He was so clever that he could solve the problem.'
          ],
        ],
      },

      {
        title: '6. Simple to Complex (Without)',

        note: `
Without + V-ing থাকলে Complex করতে:

Without + V-ing
→ If + subject + do / does / did not + V1.

অথবা Context অনুযায়ী Unless ব্যবহার করা যায়।

Unless = If ... not.
        `,

        examples: [
          [
            'Without working hard, you cannot succeed.',
            'If you do not work hard, you cannot succeed.'
          ],
          [
            'Without reading, you cannot learn.',
            'If you do not read, you cannot learn.'
          ],
          [
            'Without taking medicine, he will not recover.',
            'If he does not take medicine, he will not recover.'
          ],
        ],
      },

      {
        title: '7. Simple to Complex (By + V-ing)',

        note: `
By + V-ing থাকলে অনেক ক্ষেত্রে Complex করতে:

By + V-ing
→ If / When + subject + verb.

বাক্যের অর্থ অনুযায়ী If বা When ব্যবহার করবে।
        `,

        examples: [
          [
            'By working hard, you can succeed.',
            'If you work hard, you can succeed.'
          ],
          [
            'By reading books, we can gain knowledge.',
            'If we read books, we can gain knowledge.'
          ],
          [
            'By taking exercise, you can remain healthy.',
            'If you take exercise, you can remain healthy.'
          ],
        ],
      },

      {
        title: '8. Simple to Complex (At the time of / On)',

        note: `
On / Upon + V-ing থাকলে Complex করতে:

On / Upon + V-ing
→ When + subject + verb.

        `,

        examples: [
          [
            'On seeing the police, the thief ran away.',
            'When the thief saw the police, he ran away.'
          ],
          [
            'On reaching home, I called my mother.',
            'When I reached home, I called my mother.'
          ],
          [
            'Upon hearing the news, she became happy.',
            'When she heard the news, she became happy.'
          ],
        ],
      },

      {
        title: '9. Simple to Complex (Relative Clause)',

        note: `
Noun-এর পরে থাকা participle phrase-কে Relative Clause-এ পরিবর্তন করা যায়।

V-ing / V3 phrase
→ Who / Which / That + verb.

মানুষের জন্য Who এবং বস্তু বা প্রাণীর জন্য Which / That ব্যবহার করবে।
        `,

        examples: [
          [
            'The boy standing there is my brother.',
            'The boy who is standing there is my brother.'
          ],
          [
            'The book written by him is interesting.',
            'The book which was written by him is interesting.'
          ],
          [
            'The man wearing a blue shirt is my teacher.',
            'The man who is wearing a blue shirt is my teacher.'
          ],
        ],
      },

      {
        title: '10. Simple to Complex (Noun Clause)',

        note: `
Noun phrase-এর পরিবর্তে That / What / Whether দিয়ে Noun Clause তৈরি করা যায়।

Subject + verb + noun phrase
→ Subject + verb + that / what / whether + clause.

        `,

        examples: [
          [
            'I know his honesty.',
            'I know that he is honest.'
          ],
          [
            'I know his name.',
            'I know what his name is.'
          ],
          [
            'I am uncertain about his success.',
            'I am uncertain whether he will succeed.'
          ],
        ],
      },

      {
        title: '11. Complex to Simple (Because / As / Since)',

        note: `
Because / As / Since দিয়ে কারণ বোঝালে Simple করতে:

Because + subject + verb
→ Because of / Due to + noun / V-ing.

অর্থ একই রাখতে হবে।
        `,

        examples: [
          [
            'Because he was ill, he could not attend school.',
            'Because of his illness, he could not attend school.'
          ],
          [
            'As he was poor, he could not buy a car.',
            'Being poor, he could not buy a car.'
          ],
          [
            'Since it rained heavily, we stayed home.',
            'Because of heavy rain, we stayed home.'
          ],
        ],
      },

      {
        title: '12. Complex to Simple (Though / Although)',

        note: `
Though / Although দিয়ে শুরু হওয়া বাক্যকে Simple করতে:

Though + subject + verb
→ In spite of / Despite + noun / V-ing.

        `,

        examples: [
          [
            'Though he is poor, he is honest.',
            'In spite of being poor, he is honest.'
          ],
          [
            'Although he worked hard, he failed.',
            'Despite working hard, he failed.'
          ],
          [
            'Though he was ill, he attended school.',
            'In spite of his illness, he attended school.'
          ],
        ],
      },

      {
        title: '13. Complex to Simple (When / After / Before)',

        note: `
সময় বোঝালে Adverb Clause-কে Participle Phrase-এ পরিবর্তন করা যায়।

When + subject + verb
→ V-ing phrase.

After + subject + had + V3
→ Having + V3.

        `,

        examples: [
          [
            'When I saw the snake, I ran away.',
            'Seeing the snake, I ran away.'
          ],
          [
            'After he had finished the work, he went home.',
            'Having finished the work, he went home.'
          ],
          [
            'When she heard the news, she became happy.',
            'Hearing the news, she became happy.'
          ],
        ],
      },

      {
        title: '14. Complex to Simple (So that)',

        note: `
Purpose বোঝাতে So that-এর পরিবর্তে To / In order to ব্যবহার করা যায়।

Structure:
So that + subject + can / may + V1
→ To + V1 / In order to + V1.

        `,

        examples: [
          [
            'He works hard so that he can succeed.',
            'He works hard to succeed.'
          ],
          [
            'He went to the market so that he could buy vegetables.',
            'He went to the market to buy vegetables.'
          ],
          [
            'She studies hard so that she may get a good result.',
            'She studies hard to get a good result.'
          ],
        ],
      },

      {
        title: '15. Complex to Simple (Relative Clause)',

        note: `
Who / Which / That দিয়ে শুরু হওয়া Relative Clause-কে Participle Phrase-এ পরিবর্তন করা যায়।

Active হলে V-ing.
Passive হলে V3.
        `,

        examples: [
          [
            'The boy who is playing football is my brother.',
            'The boy playing football is my brother.'
          ],
          [
            'The book which was written by him is famous.',
            'The book written by him is famous.'
          ],
          [
            'The girl who is singing is my sister.',
            'The girl singing is my sister.'
          ],
        ],
      },

      {
        title: '16. Simple to Compound (Being / Because of)',

        note: `
Simple Sentence-এ কারণ বোঝালে Compound করতে:

Being / Because of + reason
→ Independent Clause + So + Independent Clause.

So অর্থ তাই।
        `,

        examples: [
          [
            'Being ill, he could not attend school.',
            'He was ill, so he could not attend school.'
          ],
          [
            'Because of his poverty, he could not buy a car.',
            'He was poor, so he could not buy a car.'
          ],
          [
            'Being tired, he went to bed.',
            'He was tired, so he went to bed.'
          ],
        ],
      },

      {
        title: '17. Simple to Compound (In spite of)',

        note: `
In spite of / Despite দিয়ে বিপরীত ভাব প্রকাশ করলে Compound করতে:

In spite of + noun / V-ing
→ But + Independent Clause.

        `,

        examples: [
          [
            'In spite of being poor, he is happy.',
            'He is poor, but he is happy.'
          ],
          [
            'Despite working hard, he failed.',
            'He worked hard, but he failed.'
          ],
          [
            'In spite of his illness, he attended school.',
            'He was ill, but he attended school.'
          ],
        ],
      },

      {
        title: '18. Simple to Compound (Besides / In addition to)',

        note: `
Besides / In addition to দিয়ে অতিরিক্ত তথ্য বোঝালে Compound করতে:

Besides + V-ing / noun
→ And + Independent Clause.

        `,

        examples: [
          [
            'Besides being intelligent, he is hardworking.',
            'He is intelligent, and he is hardworking.'
          ],
          [
            'Besides teaching us, he guides us.',
            'He teaches us, and he guides us.'
          ],
          [
            'In addition to singing, she dances.',
            'She sings, and she dances.'
          ],
        ],
      },

      {
        title: '19. Complex to Compound (Though / Although)',

        note: `
Though / Although দিয়ে শুরু হলে Compound করতে But ব্যবহার করা যায়।

Structure:
Though + clause, main clause
→ Clause + but + clause.
        `,

        examples: [
          [
            'Though he is poor, he is honest.',
            'He is poor, but he is honest.'
          ],
          [
            'Although he is weak, he is brave.',
            'He is weak, but he is brave.'
          ],
          [
            'Though he worked hard, he failed.',
            'He worked hard, but he failed.'
          ],
        ],
      },

      {
        title: '20. Complex to Compound (Because)',

        note: `
Because / Since / As দিয়ে কারণ বোঝালে Compound করতে So ব্যবহার করা যায়।

Because + reason, result
→ Reason + so + result.
        `,

        examples: [
          [
            'Because he was ill, he stayed home.',
            'He was ill, so he stayed home.'
          ],
          [
            'As it was raining, we stayed indoors.',
            'It was raining, so we stayed indoors.'
          ],
          [
            'Since he was tired, he went to bed.',
            'He was tired, so he went to bed.'
          ],
        ],
      },

      {
        title: '21. Complex to Compound (If / Unless)',

        note: `
If দিয়ে শর্ত বোঝালে Compound করতে Or / Otherwise ব্যবহার করা যায়।

If you do not work hard, you will fail.
→ Work hard, or you will fail.

Unless = If ... not.

        `,

        examples: [
          [
            'If you do not work hard, you will fail.',
            'Work hard, or you will fail.'
          ],
          [
            'Unless you study, you will fail.',
            'Study, or you will fail.'
          ],
          [
            'If you do not hurry, you will miss the train.',
            'Hurry up, or you will miss the train.'
          ],
        ],
      },

      {
        title: '22. Complex to Compound (As soon as)',

        note: `
As soon as দিয়ে সময় বোঝালে Compound করতে And ব্যবহার করা যায়।

As soon as + clause, clause
→ Clause + and + clause.

        `,

        examples: [
          [
            'As soon as he saw me, he smiled.',
            'He saw me, and he smiled.'
          ],
          [
            'As soon as the bell rang, the students entered the classroom.',
            'The bell rang, and the students entered the classroom.'
          ],
          [
            'As soon as I reached home, I called him.',
            'I reached home, and I called him.'
          ],
        ],
      },

      {
        title: '23. Compound to Complex (And)',

        note: `
And দিয়ে যুক্ত দুটি বাক্যের মধ্যে সময় বা ক্রম বোঝালে After / When / Before ব্যবহার করা যায়।

অর্থ অনুযায়ী conjunction নির্বাচন করতে হবে।
        `,

        examples: [
          [
            'He finished his work and went home.',
            'After he had finished his work, he went home.'
          ],
          [
            'The sun set and we returned home.',
            'When the sun set, we returned home.'
          ],
          [
            'He took his meal and went to bed.',
            'After he had taken his meal, he went to bed.'
          ],
        ],
      },

      {
        title: '24. Compound to Complex (But)',

        note: `
But দিয়ে যুক্ত বাক্যকে Although / Though দিয়ে Complex করা যায়।

        `,

        examples: [
          [
            'He is poor, but he is honest.',
            'Though he is poor, he is honest.'
          ],
          [
            'He is weak, but he is brave.',
            'Although he is weak, he is brave.'
          ],
          [
            'He worked hard, but he failed.',
            'Though he worked hard, he failed.'
          ],
        ],
      },

      {
        title: '25. Compound to Complex (Or)',

        note: `
Or দিয়ে শর্ত বা বিকল্প বোঝালে Unless / If ব্যবহার করা যায়।

        `,

        examples: [
          [
            'Work hard, or you will fail.',
            'If you do not work hard, you will fail.'
          ],
          [
            'Hurry up, or you will miss the train.',
            'Unless you hurry up, you will miss the train.'
          ],
          [
            'Read attentively, or you will not understand.',
            'If you do not read attentively, you will not understand.'
          ],
        ],
      },

      {
        title: '26. Compound to Complex (So)',

        note: `
So দিয়ে ফলাফল বোঝালে Because / Since / As ব্যবহার করা যায়।

So-এর আগের অংশটি কারণ এবং পরের অংশটি ফলাফল।
        `,

        examples: [
          [
            'He was ill, so he stayed home.',
            'Because he was ill, he stayed home.'
          ],
          [
            'It was raining, so we stayed indoors.',
            'As it was raining, we stayed indoors.'
          ],
          [
            'He was tired, so he went to bed.',
            'Since he was tired, he went to bed.'
          ],
        ],
      },

    ],

    practice: [
      {
        q: 'Being ill, he could not attend school. (Complex)',
        a: 'As he was ill, he could not attend school.'
      },
      {
        q: 'Though he is poor, he is honest. (Simple)',
        a: 'In spite of being poor, he is honest.'
      },
      {
        q: 'He is too weak to walk. (Complex)',
        a: 'He is so weak that he cannot walk.'
      },
      {
        q: 'Without working hard, you cannot succeed. (Complex)',
        a: 'If you do not work hard, you cannot succeed.'
      },
      {
        q: 'He works hard so that he can succeed. (Simple)',
        a: 'He works hard to succeed.'
      },
      {
        q: 'He was ill, so he stayed home. (Complex)',
        a: 'Because he was ill, he stayed home.'
      },
      {
        q: 'Although he is poor, he is happy. (Compound)',
        a: 'He is poor, but he is happy.'
      },
      {
        q: 'Work hard, or you will fail. (Complex)',
        a: 'If you do not work hard, you will fail.'
      },
      {
        q: 'The boy who is playing is my brother. (Simple)',
        a: 'The boy playing is my brother.'
      },
      {
        q: 'After he had finished the work, he went home. (Simple)',
        a: 'Having finished the work, he went home.'
      },
    ],
  },


  // =====================================================
  // 3. SPECIAL CHANGING SENTENCE RULES
  // =====================================================

  {
    slug: 'special-changing-rules',
    title: 'Special Changing Rules',
    summary: 'পরীক্ষায় বেশি আসা গুরুত্বপূর্ণ Special Transformation Rules এবং তাদের ব্যবহার।',

    rules: [

      {
        title: '1. Unless and If',

        note: `
Unless অর্থ If ... not.

Structure:
Unless + positive clause
= If + negative clause.

Unless-এর সঙ্গে একই clause-এ আবার not বসাবে না।
        `,

        examples: [
          [
            'Unless you study, you will fail.',
            'If you do not study, you will fail.'
          ],
          [
            'Unless you hurry, you will miss the bus.',
            'If you do not hurry, you will miss the bus.'
          ],
          [
            'If you do not work hard, you cannot succeed.',
            'Unless you work hard, you cannot succeed.'
          ],
        ],
      },

      {
        title: '2. No sooner...than and As soon as',

        note: `
দুটি ঘটনা পরপর ঘটলে ব্যবহার করা হয়।

As soon as + Past Simple
→ No sooner had + Subject + V3 + than + Past Simple.

No sooner-এর পরে had এবং than বসে।
        `,

        examples: [
          [
            'As soon as he arrived, we started.',
            'No sooner had he arrived than we started.'
          ],
          [
            'As soon as the teacher entered, the students stood up.',
            'No sooner had the teacher entered than the students stood up.'
          ],
          [
            'As soon as I saw him, I recognized him.',
            'No sooner had I seen him than I recognized him.'
          ],
        ],
      },

      {
        title: '3. Scarcely / Hardly...when',

        note: `
No sooner-এর মতোই Scarcely এবং Hardly ব্যবহার করা হয়।

Structure:
Scarcely / Hardly + had + subject + V3 + when + subject + V2.

Hardly-এর সঙ্গে when এবং No sooner-এর সঙ্গে than বসে।
        `,

        examples: [
          [
            'As soon as he reached home, it started raining.',
            'Hardly had he reached home when it started raining.'
          ],
          [
            'As soon as the train left, we arrived.',
            'Scarcely had the train left when we arrived.'
          ],
          [
            'As soon as I entered the room, the phone rang.',
            'Hardly had I entered the room when the phone rang.'
          ],
        ],
      },

      {
        title: '4. So...that and Too...to',

        note: `
So ... that + cannot / could not থাকলে Too ... to ব্যবহার করা যায়।

So + adjective + that + subject + cannot + V1
→ Too + adjective + to + V1.

তবে subject একই ব্যক্তি হলে এই নিয়ম সবচেয়ে সহজে প্রয়োগ করা যায়।
        `,

        examples: [
          [
            'He is so weak that he cannot walk.',
            'He is too weak to walk.'
          ],
          [
            'The boy is so young that he cannot understand it.',
            'The boy is too young to understand it.'
          ],
          [
            'He was so tired that he could not work.',
            'He was too tired to work.'
          ],
        ],
      },

      {
        title: '5. Although / Though and Despite',

        note: `
Although / Though-এর পরে Subject + Verb বসে।

Despite / In spite of-এর পরে Noun বা V-ing বসে।

Structure:
Although + Subject + Verb
→ Despite + Noun / V-ing.
        `,

        examples: [
          [
            'Although he is poor, he is honest.',
            'Despite being poor, he is honest.'
          ],
          [
            'Though he was ill, he attended school.',
            'In spite of his illness, he attended school.'
          ],
          [
            'Although he worked hard, he failed.',
            'Despite working hard, he failed.'
          ],
        ],
      },

      {
        title: '6. Because and Because of',

        note: `
Because-এর পরে Subject + Verb বসে।

Because of-এর পরে Noun বা V-ing বসে।

Because + clause
→ Because of + noun / V-ing.
        `,

        examples: [
          [
            'Because he was ill, he stayed home.',
            'Because of his illness, he stayed home.'
          ],
          [
            'Because it rained, we could not play.',
            'Because of the rain, we could not play.'
          ],
          [
            'Because he was careless, he made a mistake.',
            'Because of his carelessness, he made a mistake.'
          ],
        ],
      },

      {
        title: '7. Active to Passive Voice',

        note: `
Active Voice-এ Subject কাজ করে।

Passive Voice-এ Object-কে Subject বানানো হয়।

Basic Structure:
Active: Subject + Verb + Object.
Passive: Object + be verb + V3 + by + Subject.

Tense অনুযায়ী be verb পরিবর্তন হবে।
        `,

        examples: [
          ['He writes a letter.', 'A letter is written by him.'],
          ['He wrote a letter.', 'A letter was written by him.'],
          ['He will write a letter.', 'A letter will be written by him.'],
          ['He is writing a letter.', 'A letter is being written by him.'],
          ['He has written a letter.', 'A letter has been written by him.'],
          ['They are playing football.', 'Football is being played by them.'],
        ],
      },

      {
        title: '8. Direct to Indirect Speech',

        note: `
Reporting Verb Past Tense হলে সাধারণত tense পরিবর্তন হয়।

Present Simple → Past Simple
Present Continuous → Past Continuous
Present Perfect → Past Perfect
Will → Would
Can → Could

Pronoun ও Time Expression-ও প্রয়োজন অনুযায়ী পরিবর্তন হবে।

Universal Truth হলে tense পরিবর্তন হয় না।
        `,

        examples: [
          [
            'He said, "I am happy."',
            'He said that he was happy.'
          ],
          [
            'She said, "I will go."',
            'She said that she would go.'
          ],
          [
            'He said to me, "Are you ill?"',
            'He asked me if I was ill.'
          ],
          [
            'The teacher said, "The earth moves round the sun."',
            'The teacher said that the earth moves round the sun.'
          ],
        ],
      },

      {
        title: '9. Affirmative and Negative with Antonyms',

        note: `
Negative করতে Not + বিপরীত অর্থের শব্দ ব্যবহার করা যায়।

Positive word-এর opposite word ব্যবহার করতে হবে।
        `,

        examples: [
          ['He is honest.', 'He is not dishonest.'],
          ['He is wise.', 'He is not foolish.'],
          ['The man is brave.', 'The man is not cowardly.'],
          ['He is happy.', 'He is not unhappy.'],
          ['The question is easy.', 'The question is not difficult.'],
        ],
      },

      {
        title: '10. Both...and and Not only...but also',

        note: `
দুটি বিষয় একসঙ্গে বোঝাতে:

Both A and B
= Not only A but also B.

Not only-এর পরে প্রথম অংশ এবং but also-এর পরে দ্বিতীয় অংশ বসবে।
        `,

        examples: [
          [
            'Both Rahim and Karim are students.',
            'Not only Rahim but also Karim is a student.'
          ],
          [
            'Both reading and writing are important.',
            'Not only reading but also writing is important.'
          ],
          [
            'Both he and his brother play football.',
            'Not only he but also his brother plays football.'
          ],
        ],
      },

    ],

    practice: [
      {
        q: 'Unless you study, you will fail. (If)',
        a: 'If you do not study, you will fail.'
      },
      {
        q: 'Although he is poor, he is honest. (Despite)',
        a: 'Despite being poor, he is honest.'
      },
      {
        q: 'Because he was ill, he stayed home. (Because of)',
        a: 'Because of his illness, he stayed home.'
      },
      {
        q: 'He is so weak that he cannot walk. (Too...to)',
        a: 'He is too weak to walk.'
      },
      {
        q: 'As soon as he arrived, we started. (No sooner)',
        a: 'No sooner had he arrived than we started.'
      },
      {
        q: 'He writes a letter. (Passive)',
        a: 'A letter is written by him.'
      },
      {
        q: 'She said, "I am happy." (Indirect)',
        a: 'She said that she was happy.'
      },
      {
        q: 'Both Rina and Mina are intelligent. (Not only...but also)',
        a: 'Not only Rina but also Mina is intelligent.'
      },
    ],
  },

];

export const getTopic = (slug: string) =>
  TOPICS.find((t) => t.slug === slug);

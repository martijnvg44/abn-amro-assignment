# ABN AMRO FE Assignment

## Why I used this tech stack

Although I have experience with different types of technology, my bread and butter is React.
I wanted to show by doing this in Vue that I can quickly change to a new technology and that I am not limited to a specific framework.

## Trade-offs

What I would do differently or improve with more time:

### Fetching & the API

The API allows fetching 250 shows at once. Without fetching all the shows that are available all at once, I cannot guarantee that I will have all the genres available. It is also not possible with this API to fetch shows by genre. For the sake of the assignment I decided I will fetch 3 pages to have a big enough sample size to work with.

I realise this is something that can be further optimised to increase performance because now I am loading all the cards at once.

### Skip link

If a user now wants to skip to the next genre with their keyboard, that person now needs to tab through the entire row. It would be nice to have a skip link for them on every row so they can easily move up and down through the page.

### Scroll bar

I really like to just use a scroll bar for a horizontal scroll like this. It is easy to implement and looks good.
If you don't hide the scroll bar, it doesn't look good on windows. But if you remove the scroll bar, its not very accessible for mouse-only users.
I decided to add these arrow buttons on both sides to compensate for this lack of accessibility.

### Loading & error states

A library would be nice for dealing with requests. But for now I kept it simple and created my own state.

## How to Run

```bash
npm install
npm run dev
```

## How to Test

```bash
npm test
```

## How to view

Visit

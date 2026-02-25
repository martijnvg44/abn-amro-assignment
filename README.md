# ABN AMRO FE Assignment

## How to view

Visit https://startling-speculoos-aaf657.netlify.app/

## How to run

```bash
npm install
npm run dev
```

## How to test

```bash
npm test
```

## Why I used this tech stack

I have mostly worked with React in recent years, so I chose Vue for this assignment
to demonstrate that I can pick up a new framework quickly and deliver quality work with it.

## Trade-offs

What I would do differently or improve with more time:

### Fetching & the API

The API allows fetching 250 shows at once. Without fetching all the shows that are available all at once, I cannot guarantee that I will have all the genres available. It is also not possible with this API to fetch shows by genre. For the sake of the assignment I decided I will fetch 3 pages to have a big enough sample size to work with.

### Rendering performance

Currently all 750 fetched shows are rendered at once. I would improve this by using an IntersectionObserver to only render more rows or shows when entering the viewport.
Another way could also be using a library that already manages this really well.

### Scroll bar

I really like to just use a scroll bar for a horizontal scroll like this. It is easy to implement and looks good.
If you don't hide the scroll bar, it doesn't look good on windows. But if you remove the scroll bar, its not very accessible for mouse-only users.
I decided to add these arrow buttons on both sides to compensate for this lack of accessibility.

### Loading & error states

A library would be nice for dealing with requests. But for now I kept it simple and created my own state.

### Skip link

If a user now wants to skip to the next genre with their keyboard, that person now needs to tab through the entire row. It would be nice to have a skip link for them on every row so they can easily move up and down through the page.

### TypeScript

I would migrate to TypeScript for better type safety and maintainability

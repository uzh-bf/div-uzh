# Digital Visualizations

## About this Repository

This repository contains all website data and code corresponding to the "digital visualizations" project at the Teaching Center of the Institute of Banking and Finance (University of Zurich): [www.div.uzh.ch](https://www.div.uzh.ch)

## Project Structure

The project is structured in a way that development can take place on the (default) dev-branch, while only finished and deployed versions of the site should be merged into the master-branch. Furthermore, all content of the development branch is automatically deployed to Vercel under [https://div-uzh.vercel.app](https://div-uzh.vercel.app).

Thanks to the included netlifyCMS, most of the content can be modified with an easy UI under [https://div-uzh.vercel.app/admin/index.html](https://div-uzh.vercel.app/admin/index.html). Please consider the following things when working with the CMS:

- In order to log into the CMS, you need corresponding access rights to this repository
- Everything you change will be commited onto the dev-branch of this repository in your name
- Things changed through the CMS and committed to the dev-branch will not be automatically deployed to the project website [www.div.uzh.ch](https://www.div.uzh.ch)

As the website is mainly build upon `NextJS` and `React`, a local instance on [http://localhost:3000](http://localhost:3000) can easily be run by using the commands `npm run dev` or `yarn dev`.

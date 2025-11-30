import express from "express"
import scrapeQuotes from '../crawler/crawler.js'



const router = express.Router()

router.get('/quotes', async(req,res) => {
    try{
        const result = await scrapeQuotes(req.query.author)
        res.status(200).send(result)
    }catch(err){
        console.log(err)
        res.status(500).send()
    }
})

export default router
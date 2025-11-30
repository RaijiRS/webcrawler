import axios from "axios"
import * as cheerio from "cheerio"



async function scrapeQuotes(author){
    try{
        const url = `https://quotes.toscrape.com/`
        const response = await axios.get(url)

        const $ = cheerio.load(response.data)
        //Select all elements with the class qoute
        const  quote = $('.quote')
        const quoteList = []
        

        quote.each(function(index, element){
            const $element = $(element)
            const scrapedAuthor = $element.find(".author").text()
            const text = $element.find(".text").text()
            const tags = []
            $element.find(".tags a").each((i, tagElement) => {
                tags.push($(tagElement).text())
            })
           if (!author || author === scrapedAuthor) {
    
    
                quoteList.push({
                    quote: text, 
                    author: scrapedAuthor, 
                    tags: tags})
            }

            
        })

        return quoteList

    }catch(err){
        throw err
    }
}

export default scrapeQuotes
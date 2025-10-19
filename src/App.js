import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {wordFrequency:[]};
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }


  renderChart() {
    const data = this.state.wordFrequency.sort((a,b)=>b[1]-a[1]).slice(0,5)
    console.log(data)
    // your code here

    // dims
    const width = 1000;
    const height = 200;

    // select svg container and set its attrs
    const svg = d3.select(".svg_parent")
      .attr("width", width)
      .attr("height", height);

    if (!data.length) {
      svg.selectAll('text').remove();
      return;
    }
    // create a linear scale for font size
    const fontSizeScale = d3.scaleLinear()
      .domain([d3.min(data, d => d[1]), d3.max(data, d => d[1])])
      .range([10, 80]);

    // position based on most frequent
    const positions = [
      {x: width*0.15, y:height/2},
      {x: width*0.35, y:height/2},
      {x: width*0.5, y:height/2},
      {x: width*0.65, y:height/2},
      {x: width*0.8, y:height/2}
    ];

    // all content of text elementss
    const textElements = svg.selectAll('text')
      .data(data, d => d[0]);
    
    // handle new words entering the top 5.
    const enterSelection = textElements.enter()
        .append("text")
        .text(d => d[0]) 
        .attr("x", (d, i) => positions[i].x)
        .attr("y", (d, i) => positions[i].y)
        .style("font-size", "0px") 
        .style("text-anchor", "middle")
        .style("dominant-baseline", "middle")
        .style("font-family", "Impact, sans-serif")
        .attr("fill", "#1f77b4") // A nice blue color.
        .attr("fill-opacity", 1); 

    // animate both new and existing words 
    enterSelection.merge(textElements)
        .transition()
        .duration(4000)
        .attr("x", (d, i) => positions[i].x) 
        .attr("y", (d, i) => positions[i].y)
        .style("font-size", d => `${fontSizeScale(d[1]) || 13}px`) 

    // make sure elements disappear if they are not in the 'new' top 5 words
    textElements.exit()
      .transition()
      .duration(500) 
      .style("font-size", "0px")
      .attr("fill-opacity", 0.6)
      .remove();
  }

  render() {
    return (
      <div className="parent">
        <div className="child1" style={{width: 1000 }}>
        <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }}/>
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
                var input_data = document.getElementById("input_field").value
                this.setState({wordFrequency:this.getWordFrequency(input_data)})
              }}
            > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;


import { AfterViewInit, Component, ElementRef, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import * as d3 from 'd3';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('d3');
  ngOnInit(): void {
  
  }

  ngAfterViewInit(): void {
  const width = 400;
  const height = 400;
  const margin = { bottom: 40 };

  const svg = d3.select('#chart-container')
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .style('border', '1px solid red');

  const xScale = d3.scaleLinear()
    .domain([0, 100])
    .range([20, width - 20]);

  // X axis
  svg.append('g')
    .attr('class', 'x-axis')
    .attr('transform', `translate(0, ${height - margin.bottom})`)
    .call(d3.axisBottom(xScale));

  // Brush
  const axisY = height - margin.bottom;
const brushHeight = 40;
  const brush = d3.brushX()
    .extent([
        [20, axisY - brushHeight],  // top-left
  [width - 20, axisY]    
    ])
    .on('end', (event) => {
      if (!event.selection) return;

      const [x0, x1] = event.selection;

      console.log('Pixels:', x0, x1);
      console.log('Data:', xScale.invert(x0), xScale.invert(x1));
      brush.on(".brush", null);
    });

  svg.append('g')
    .attr('class', 'brush')
    .call(brush);
}

}

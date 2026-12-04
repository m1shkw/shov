import React, { PureComponent } from 'react'

import Stitch from '../Stitch/Stitch.jsx'

import {
  columns,
  rows,
  holeX,
  holeY,
  nearestHole,
  scenePoint
} from '../../javascript/utilities.js'
import { title } from '../../javascript/title.js'

export default class Canvas extends PureComponent {
  constructor(props) {
    super(props)

    this.state = {
      start: null,
      end: null
    }

    this.svg = React.createRef()
  }

  getHole = (e) => {
    const [x, y] = scenePoint(e, this.svg.current)
    return nearestHole(x, y)
  }

  handleMouseDown = (e) => {
    const { voice, handleSew } = this.props
    const hole = this.getHole(e)

    if (voice == 'cross' || voice == 'knot') {
      handleSew(hole, hole)
    } else {
      this.setState({ start: hole, end: hole })
    }
  }

  handleMouseMove = (e) => {
    if (this.state.start) {
      this.setState({ end: this.getHole(e) })
    }
  }

  handleMouseUp = () => {
    const { voice, handleSew } = this.props
    const { start, end } = this.state

    if (!start) {
      return
    }

    let from = start
    let to = end

    if (to[0] < from[0]) {
      from = end
      to = start
    }

    if (to[0] == from[0]) {
      const length = voice == 'silk' ? 4 : 1
      to = [Math.min(from[0] + length, columns - 1), to[1]]
    }

    handleSew(from, to)
    this.setState({ start: null, end: null })
  }

  renderHoles() {
    const holes = []

    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        holes.push(
          <circle
            key={column + '-' + row}
            className="hole"
            cx={holeX(column)}
            cy={holeY(row)}
            r="2"
          />
        )
      }
    }

    return holes
  }

  renderTitle() {
    return title.map(([column, row]) => {
      const x = holeX(column)
      const y = holeY(row)

      return (
        <path
          key={column + '-' + row}
          d={`M${x - 10} ${y - 10}L${x + 10} ${y + 10}M${x + 10} ${y - 10}L${x - 10} ${y + 10}`}
        />
      )
    })
  }

  render() {
    const { stitches, step, voice, handleUnpick } = this.props
    const { start, end } = this.state

    const elements = stitches.map((stitch) => (
      <Stitch
        key={stitch.id}
        stitch={stitch}
        playing={stitch.from[0] == step}
        handleUnpick={handleUnpick}
      />
    ))

    return (
      <svg
        className="Canvas"
        viewBox="0 0 1440 900"
        ref={this.svg}
        onMouseDown={this.handleMouseDown}
        onMouseMove={this.handleMouseMove}
        onMouseUp={this.handleMouseUp}
        onMouseLeave={this.handleMouseUp}
      >
        <g className="title">{this.renderTitle()}</g>
        <g>{this.renderHoles()}</g>
        <g>{elements}</g>

        {start && (
          <Stitch stitch={{ voice, from: start, to: end }} preview={true} />
        )}
      </svg>
    )
  }
}

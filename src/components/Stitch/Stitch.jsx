import classnames from 'classnames'
import React, { PureComponent } from 'react'

import { holeX, holeY } from '../../javascript/utilities.js'

export default class Stitch extends PureComponent {
  constructor(props) {
    super(props)
  }

  renderShape() {
    const { voice, from, to } = this.props.stitch

    const x1 = holeX(from[0])
    const y1 = holeY(from[1])
    const x2 = holeX(to[0])
    const y2 = holeY(to[1])

    if (voice == 'cross') {
      return (
        <path
          d={`M${x1 - 12} ${y1 - 12}L${x1 + 12} ${y1 + 12}M${x1 + 12} ${y1 - 12}L${x1 - 12} ${y1 + 12}`}
        />
      )
    }

    if (voice == 'knot') {
      return <circle cx={x1} cy={y1} r="11" />
    }

    if (voice == 'silk') {
      const middle = (x1 + x2) / 2

      return (
        <path d={`M${x1} ${y1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`} />
      )
    }

    return <path d={`M${x1} ${y1}L${x2} ${y2}`} />
  }

  handleMouseDown = (e) => {
    const { stitch, handleUnpick } = this.props

    e.stopPropagation()
    handleUnpick(stitch.id)
  }

  render() {
    const { stitch, playing, preview } = this.props

    const classes = classnames({
      Stitch: true,
      [stitch.voice]: true,
      playing: playing,
      preview: preview
    })

    return (
      <g className={classes} onMouseDown={this.handleMouseDown}>
        {this.renderShape()}
      </g>
    )
  }
}

import React, { PureComponent } from 'react'

import { scenePoint } from '../../javascript/utilities.js'
import { rustle } from '../../javascript/instruments.js'

const length = 22
const segment = 8
const gravity = 0.28
const damping = 0.96
const tightness = 6
const needle =
  'M232.408 0.368164L237.759 7.86133L152.209 47.1133L151.751 46.2256L232.144 0L232.408 0.368164ZM229.928 6.3916C229.376 5.43502 227.378 5.55461 225.464 6.65918C223.551 7.76375 222.448 9.43505 223 10.3916C223.553 11.3479 225.551 11.2275 227.464 10.123C229.377 9.01851 230.48 7.3482 229.928 6.3916Z'

export default class Needle extends PureComponent {
  constructor(props) {
    super(props)

    this.state = {
      mouse: [-200, -200],
      points: []
    }

    this.svg = React.createRef()
    this.lastMouse = [-200, -200]

    this.points = []

    for (let i = 0; i < length; i++) {
      const y = -200 + i * segment
      this.points.push({ x: -200, y: y, px: -200, py: y })
    }
  }

  componentDidMount() {
    window.addEventListener('mousemove', this.handleMouseMove)
    this.frame = requestAnimationFrame(this.moveThread)
  }

  componentWillUnmount() {
    window.removeEventListener('mousemove', this.handleMouseMove)
    cancelAnimationFrame(this.frame)
  }

  handleMouseMove = (e) => {
    this.setState({ mouse: scenePoint(e, this.svg.current) })
  }

  moveThread = () => {
    const [x, y] = this.state.mouse
    const points = this.points
    const speed = Math.hypot(x - this.lastMouse[0], y - this.lastMouse[1])

    rustle(Math.min(speed, 40))
    this.lastMouse = [x, y]

    points[0].x = x + 75
    points[0].y = y - 38
    points[0].px = points[0].x
    points[0].py = points[0].y

    for (let i = 1; i < length; i++) {
      const point = points[i]
      const vx = (point.x - point.px) * damping
      const vy = (point.y - point.py) * damping

      point.px = point.x
      point.py = point.y
      point.x += vx
      point.y += vy + gravity
    }

    for (let pull = 0; pull < tightness; pull++) {
      for (let i = 1; i < length; i++) {
        const previous = points[i - 1]
        const point = points[i]
        const dx = point.x - previous.x
        const dy = point.y - previous.y
        const distance = Math.hypot(dx, dy)
        const shift = (distance - segment) / distance

        if (i == 1) {
          point.x -= dx * shift
          point.y -= dy * shift
        } else {
          previous.x += (dx * shift) / 2
          previous.y += (dy * shift) / 2
          point.x -= (dx * shift) / 2
          point.y -= (dy * shift) / 2
        }
      }
    }

    this.setState({ points: points.map((p) => [p.x, p.y]) })
    this.frame = requestAnimationFrame(this.moveThread)
  }

  render() {
    const { color } = this.props
    const { mouse, points } = this.state

    let thread = ''

    points.forEach(([x, y], i) => {
      if (i == 0) {
        thread += `M${x} ${y}`
      } else if (i < points.length - 1) {
        const [nextX, nextY] = points[i + 1]
        thread += `Q${x} ${y} ${(x + nextX) / 2} ${(y + nextY) / 2}`
      } else {
        thread += `L${x} ${y}`
      }
    })

    return (
      <svg className="Needle" viewBox="0 0 1440 900" ref={this.svg}>
        <path className="thread" d={thread} stroke={color} />
        <path
          className="needle"
          d={needle}
          transform={`translate(${mouse[0] - 152} ${mouse[1] - 47})`}
        />
      </svg>
    )
  }
}

module.exports = {
  theme: {
    extend: {
      keyframes: {
        goRight: {
          from: { left: '-619px' },
          to: { left: '0px' }
        },
        goLeft: {
          from: { right: '-619px' },
          to: { right: '0px' }
        }
      },
      animation: {
        goRight: 'goRight 2s',
        goLeft: 'goLeft 2s'
      }
    }
  }
}
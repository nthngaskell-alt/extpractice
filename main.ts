//% color="#AA278F" block="Screen Shake"
namespace ScreenShake {
  //%block="screen shake"
  export function screenShake() {
	  for (let i = 0; i < 5; i++) {
      scene.setOffsetX(randint(-10, 30))
      scene.setOffsetY(randint(-10, 30))
      pause(10)
  } }
  
}

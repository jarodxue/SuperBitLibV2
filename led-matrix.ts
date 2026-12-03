/*
 * 8x8 WS2812 LED 点阵图案显示扩展
 * 行优先映射：index = y * 8 + x
 * 支持内置图案和自定义 8 行字符串图案
 */

//% color="#2E8B57" weight=28 icon="\uf00a"
namespace SuperBitV2_LED {

    /** 内置图案列表 */
    export enum LedShape {
        //% block="红心"
        Heart,
        //% block="向上箭头"
        ArrowUp,
        //% block="向右箭头"
        ArrowRight,
        //% block="向下箭头"
        ArrowDown,
        //% block="向左箭头"
        ArrowLeft,
        //% block="音符"
        Note,
        //% block="猫脸"
        Cat,
        //% block="笑脸"
        Smile
    }

    // 内置图案：8 行字符串，"1" 亮 "0" 灭
    const SHAPES: string[][] = [
        ["00000000", "01100110", "11111111", "11111111", "11111111", "01111110", "00111100", "00011000"],  // Heart
        ["00011000", "00111100", "01111110", "11111111", "00011000", "00011000", "00011000", "00011000"],  // ArrowUp
        ["00001000", "00001100", "00001110", "11111111", "11111111", "00001110", "00001100", "00001000"],  // ArrowRight
        ["00011000", "00011000", "00011000", "00011000", "11111111", "01111110", "00111100", "00011000"],  // ArrowDown
        ["00010000", "00110000", "01110000", "11111111", "11111111", "01110000", "00110000", "00010000"],  // ArrowLeft
        ["00001100", "00001110", "00001011", "00001000", "00001000", "01111000", "11111000", "01110000"],  // Note
        ["10000001", "11000011", "11111111", "11011011", "11111111", "11111111", "01111110", "00111100"],  // Cat
        ["00111100", "01000010", "10100101", "10000001", "10100101", "10011001", "01000010", "00111100"]   // Smile
    ];

    /**
     * 创建 8x8 LED 点阵灯带
     * @param pin 数据引脚，默认 P8
     * @param brightness 亮度 0~255，默认 30
     */
    //% blockId=SBV2_LED_create block="创建8x8点阵|引脚 %pin|亮度 %brightness"
    //% pin.fieldEditor="gridpicker" pin.fieldOptions.columns=5
    //% brightness.min=0 brightness.max=255 brightness.defl=30
    //% pin.defl=DigitalPin.P8
    //% weight=100 blockGap=8
    export function create(pin: DigitalPin, brightness: number): neopixel.Strip {
        let s = neopixel.create(pin, 64, NeoPixelMode.RGB);
        s.setBrightness(brightness);
        return s;
    }

    /**
     * 在 8x8 点阵上显示一个内置图案
     * @param strip 灯带对象
     * @param shape 内置图案
     * @param fg 前景色（图案）
     * @param bg 背景色
     */
    //% blockId=SBV2_LED_showShape block="%strip|显示图案 %shape 前景 %fg 背景 %bg"
    //% strip.defl=strip
    //% fg.defl=0xff0000 bg.defl=0x000028
    //% weight=90 blockGap=8
    export function showShape(strip: neopixel.Strip, shape: LedShape, fg: number, bg: number): void {
        showCustom(strip, SHAPES[shape], fg, bg);
    }

    /**
     * 在 8x8 点阵上显示自定义图案（8 行字符串，每行 8 个 "1"/"0"）
     * @param strip 灯带对象
     * @param pattern 图案数组
     * @param fg 前景色
     * @param bg 背景色
     */
    //% blockId=SBV2_LED_showCustom block="%strip|显示自定义图案 %pattern 前景 %fg 背景 %bg"
    //% strip.defl=strip
    //% fg.defl=0xff0000 bg.defl=0x000028
    //% weight=80 blockGap=8
    export function showCustom(strip: neopixel.Strip, pattern: string[], fg: number, bg: number): void {
        for (let y = 0; y < 8; y++) {
            let row = pattern[y];
            for (let x = 0; x < 8; x++) {
                let c = row.charAt(x) == "1" ? fg : bg;
                strip.setPixelColor(y * 8 + x, c);
            }
        }
        strip.show();
    }

    /**
     * 清除点阵（全部设为指定颜色）
     * @param strip 灯带对象
     * @param color 颜色，默认黑色（熄灭）
     */
    //% blockId=SBV2_LED_clear block="%strip|清屏为 %color"
    //% strip.defl=strip
    //% color.defl=0x000000
    //% weight=70
    export function clear(strip: neopixel.Strip, color: number): void {
        for (let i = 0; i < 64; i++) {
            strip.setPixelColor(i, color);
        }
        strip.show();
    }
}

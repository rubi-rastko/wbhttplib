class ISVGScreen {
    constructor( domSvgLines ) {
        this.buffer = "";
        this.lineOffset = 0;
        this.screenLines = document.querySelectorAll(`${domSvgLines} > text tspan`);
    }

    parseIntoLines( ) {
        var tspanArray = [];
    
        for ( var i = 0; i < 4; i++ ) {
            tspanArray.push( this.buffer.toString().slice(
                i * 30, i * 30 + 30
            ));
        }
    
        for ( var i = 0; i < tspanArray.length; i++ ) {
            this.screenLines[ i ].innerHTML = tspanArray[ i ];
        }
    }
}

export { ISVGScreen };

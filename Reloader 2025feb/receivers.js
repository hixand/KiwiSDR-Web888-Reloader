// this is config is based on the autoreloader v3.5 from theswlchannel
// find her repo here: >>> https://github.com/theverygaming/uvbstuff


const kiwilistDay = [
    { url: "http://kiwisdr1:8073/", timeout: 60, timelimit: null },
    { url: "http://kiwisdr2:8073/", timeout: 60, timelimit: null },

];
const kiwilistNight = [
    { url: "http://kiwisdr1:8073/", timeout: 60, timelimit: null },
     { url: "http://kiwisdr2:8073/", timeout: 60, timelimit: null },


];

const reloadMinutes = 60; // max time using the kiwi sdr after finding a receiver
const retryMinutes = 0.05; // time until retrying when finding a suitable receiver failed 

const kiwiConfig = {
    freq: "4625",
    mode: "usb",
    zoom: "11",
    startPass: "0",
    endPass: "3500",
    colormap: "1",
    volume: "180",
};

const config = {
    timeout: 3000,
    scoreSNRMult: 1, 
    scoreUsageMult: 20,
    scoreTimeMult: 1, 
    usageDisallowTolerance: 2, 
};

// fall back kiwi sdr, make sure u have permission to use this kiwisdr as a fall back kiwisdr
const fallback = true;
const fallbackUrl = "http://21906.proxy.kiwisdr.com:8073/";
const fallbackReloadMinutes = 25;
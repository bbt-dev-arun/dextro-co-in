
const fs = require('fs');
const content = fs.readFileSync('d:/Wallpaper/clonev2/clonev2/reference/zenda.css', 'utf8');
const classes = [
    '.section_schs-marquee',
    '.schs-marquee_container',
    '.schs-marquee_component',
    '.schs-marquee_wrap',
    '.schs-marquee_track',
    '.schs-marquee_list',
    '.schs-marquee_list-items',
    '.schs-marquee_title',
    '.schs-marquee_dot',
    '.schs-marquee_gradient',
    '.is-blue',
    '.is-pink',
    '.is-orange',
    '.is-purple'
];

classes.forEach(cls => {
    const regex = new RegExp(cls.replace('.', '\\.') + '\\{[^}]*\\}', 'g');
    const matches = content.match(regex);
    if (matches) {
        matches.forEach(m => console.log(m));
    }
});

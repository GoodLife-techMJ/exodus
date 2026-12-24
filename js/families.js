// 家譜：一家一家的名字，父親站在前面，唸到哪個孩子，哪個孩子就亮起來
import { above, bg, glint, lampB, lampV, lerp, me, onUpdate, people, play, talk, tween } from './kit.js';
import { showName } from './troupe.js';
// ── 一家一家的名字：父親站在前面，唸到哪個孩子，哪個孩子就亮起來 ──
// families = [{ father: ['reubenm', 'ochre', '流便'], children: ['哈諾', …], girls: ['西拉'], hidden: 父親不在場 }]
export function familyRow(families, startX, { childSpacing = 1.05, familyGap = 2.6 } = {}) {
  const childKinds = ['youth', 'man', 'boy', 'youth', 'boy'], childScales = [0.86, 0.94, 0.66, 0.8, 0.58]; let nextX = startX;
  return families.map(({ father: [kind, garb, name], children, girls = [], hidden = false }) => {
    const fatherX = nextX, father = hidden ? null : people([[kind, fatherX, -1.4, garb]], { sp: 2.6 })[0], lantern = lampV(fatherX - 1.1, -2.8, false); lantern.k = 0.12; father?.face('down');
    const members = [...children, ...girls].map((childName, index) => {
      const x = fatherX + 1.35 + index * childSpacing, isGirl = index >= children.length, person = people([[isGirl ? 'girl' : childKinds[index % 5], x, -1.2 - (index % 2) * 0.55, garb, isGirl ? 0.8 : childScales[index % 5]]], { sp: 2.6 })[0]; person.face('down');
      return { person, tag: talk(childName, above(person.p, 2.5 + (index % 2) * 0.62)) };
    });
    nextX = fatherX + 1.35 + members.length * childSpacing + familyGap;
    const family = { father, lantern, members, x: fatherX, centre: (fatherX + nextX - familyGap) / 2, tag: talk(name, () => {}) };
    if (father) family.tag = talk(name, above(father.p, 2.7));
    family.callFather = () => { bg(lantern.to(1, 0.8)); play('star'); showName(family.tag, 3.4); };
    family.call = index => { const { person, tag } = members[index]; play('pop'); showName(tag, 3); person.face('down'); person.a.u.uBirth.value = 0.55; bg(tween(0.7, t => person.a.u.uBirth.value = 0.55 + 0.45 * t)); glint(person.p.x, person.p.y + 1.6, person.p.z + 0.2, '#ffe2a0', 6); };
    return family;
  });
}
// 依照斷句的順序，一句叫一個名字：callEach(family, 從第幾句開始, 從第幾個孩子開始, 幾個)
export const callEach = (family, firstPhrase, firstChild, count) => Object.fromEntries(Array.from({ length: count }, (_, offset) => [firstPhrase + offset, () => family.call(firstChild + offset)]));
export const followedLantern = families => { const light = { x: families[0].x }; onUpdate(() => { const nearest = families.reduce((best, family) => Math.abs(family.centre - me.p.x) < Math.abs(best.centre - me.p.x) ? family : best); light.x = lerp(light.x, nearest.centre, 0.06); lampB.position.set(light.x, 3, 0.4); lampB.color.set('#ffb060'); lampB.distance = 19; lampB.intensity = 19; }); return light; };

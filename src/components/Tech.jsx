import { Section } from "../hoc";
import Reveal from "./Reveal";
import { skillGroups } from "../constants";

const Tech = () => (
  <Section id='skills' eyebrow='Skills' title='Technical skills'>
    <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {skillGroups.map((group, i) => (
        <Reveal as='li' key={group.title} delay={(i % 3) * 0.05} className='card p-5 sm:p-6'>
          <h3 className='text-[15px] font-semibold text-white'>{group.title}</h3>
          <ul className='mt-4 flex flex-wrap gap-2'>
            {group.items.map((item) => (
              <li key={item} className='chip !text-[12.5px] !text-white-100/90'>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ul>
  </Section>
);

export default Tech;

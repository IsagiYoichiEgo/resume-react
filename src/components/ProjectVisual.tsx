import type { Project } from '../data/resume';
import './project-previews.css';

export const shot = (id: Project['id'], view: 'preview'|'mobile'|'alt'='preview') =>
  import.meta.env.BASE_URL + 'assets/' + id + '-' + view + '.webp';

export function ProjectVisual({ id }: { id: Project['id'] }) {
  return <span className={'artwork shot-' + id} aria-hidden="true">
    {id === 'aihuda' ? <>
      <span className="phone device"><img src={shot(id,'alt')} alt="" loading="lazy" /></span>
      <span className="phone device"><img src={shot(id,'mobile')} alt="" loading="lazy" /></span></>
    : <>
      <span className="notebook">
        <span className="desktop device"><img src={shot(id)} alt="" loading="lazy"/></span>
        <span className="baseplate"><span className="keyboard"/><span className="trackpad"/></span>
        <span className="rim" />
      </span>
      {id!=='bookstore' && <span className="phone device"><img src={shot(id,'mobile')} alt="" loading="lazy" /></span>}
    </>}
  </span>;
}

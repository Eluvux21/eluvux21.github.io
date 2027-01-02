import { describe, expect, it } from 'vitest'
import { profile, socialLinks } from '@/content/profile'
import { professionalExperiences } from '@/content/experiences'
import { projects } from '@/content/projects'
import { footballExperiences } from '@/content/football'
import { certificationGroups, certifications, education } from '@/content/education'
import { languages } from '@/content/skills'

describe('données du site', () => {
  it('contient le profil principal', () => {
    expect(profile.name).toBe('Erwan Lepron')
  })

  it('contient les expériences associatives, scolaires et Fnac Darty', () => {
    expect(professionalExperiences).toHaveLength(6)
    expect(professionalExperiences.map((experience) => experience.id)).toEqual([
      'ambassadeur-epitech',
      'cobra-coding-club',
      'commercialite-darty',
      'pipe-care-darty',
      'navigation-darty',
      'ambassadeur-international-laval',
    ])
    expect(professionalExperiences[5]).toMatchObject({
      role: 'Ambassadeur international Epitech',
      company: 'Université Laval',
      period: '2026 - 2027',
    })
  })

  it('contient les trois projets détaillés', () => {
    expect(projects.map((project) => project.id)).toEqual(['konstrukt', 'trainup', 'collarobotion'])
    expect(projects.every((project) => project.context && project.approach)).toBe(true)
  })

  it('valorise les premières responsabilités d’entraîneur sans reprendre les détails supprimés', () => {
    const villemoisson = footballExperiences.find(
      (experience) => experience.id === 'villemoisson-encadrement',
    )
    const footballText = footballExperiences
      .map((experience) =>
        [experience.description, ...experience.responsibilities, ...experience.highlights].join(
          ' ',
        ),
      )
      .join(' ')

    expect(villemoisson?.description).toContain('16 ans')
    expect(villemoisson?.description).toContain('vingtaine d’enfants')
    expect(footballExperiences.map((experience) => experience.id)).toEqual([
      'villemoisson-joueur',
      'fleury-joueur',
      'selection-essonne-futsal',
      'villemoisson-encadrement',
      'villemoisson-communication',
      'fleury-entraineur-adjoint',
      'fleury-entraineur-gardiennes',
      'cfiq-u11f',
    ])
    expect(
      footballExperiences.find((experience) => experience.id === 'cfiq-u11f')?.responsibilities,
    ).toHaveLength(3)
    expect(footballText).not.toMatch(
      /U18 R3|trois entraînements collectifs|séance spécifique gardien par semaine/i,
    )
    expect(footballExperiences.some((experience) => experience.id === 'cfiq-u11f')).toBe(true)
  })

  it('affiche les intitulés football exacts et leurs logos', () => {
    expect(
      certifications
        .filter((certification) => certification.category === 'football')
        .map((certification) => certification.title),
    ).toEqual([
      'Certificat Fédéral Initiateur U14/U19 - Certifié',
      'Certificat Fédéral Initiateur U10/U13 - Certifié',
    ])
    expect(education.every((item) => item.logo)).toBe(true)
    expect(certifications.every((item) => item.logo)).toBe(true)
    expect(certificationGroups.map((group) => group.title)).toEqual([
      'IBM Certifications',
      'Fédération Française de Football',
    ])
    expect(professionalExperiences.every((experience) => experience.logo)).toBe(true)
    expect(footballExperiences.every((experience) => experience.logo)).toBe(true)
  })

  it('fournit des liens de contact directs', () => {
    expect(socialLinks.map((link) => link.href)).toEqual([
      'https://www.linkedin.com/in/erwan-lepron/',
    ])
    expect(profile.email).toBe('erwan.lepron@epitech.eu')
  })

  it('décrit la sélection départementale de futsal', () => {
    const futsal = footballExperiences.find(
      (experience) => experience.id === 'selection-essonne-futsal',
    )

    expect(futsal?.role).toBe('Convoqué en sélection départementale')
    expect(futsal?.description).toContain('pendant deux ans')
    expect(futsal?.description).toContain('au FC Fleury 91')
    expect(futsal?.description).toContain('jamais pratiquée auparavant')
    expect(futsal?.description).toContain('m’imposer dans les buts')
    expect(futsal?.description).toContain('District 91')
  })

  it('renseigne le diplôme EPITECH et les langues', () => {
    expect(education[0].title).toBe(
      'Titre RNCP niveau 7 Expert en ingénierie logicielle visé par le Ministère de l’enseignement du supérieur et de la recherche (BAC +5)',
    )
    expect(languages.map((language) => [language.name, language.level])).toEqual([
      ['Français', 'Natif'],
      ['Anglais', 'B2'],
      ['Espagnol', 'A2/B1'],
    ])
  })
})

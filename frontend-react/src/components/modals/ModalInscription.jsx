import React from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import inscriptionsService from '../../api/inscriptionsService'
import utilisateursService from '../../api/utilisateursService'
import classesService from '../../api/classesService'
import matieresService from '../../api/matieresService'

/**
 * Modal de création d'inscription
 */
const ModalInscription = ({ ouvert, onFermer }) => {
  const queryClient = useQueryClient()

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      studentId: '',
      classId: '',
      subjectId: '',
      semester: 'S1',
      academicYear: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1),
      enrollmentDate: new Date().toISOString().split('T')[0]
    }
  })

  // Récupération des données
  const { data: utilisateurs = [] } = useQuery({
    queryKey: ['utilisateurs'],
    queryFn: utilisateursService.obtenirTous
  })

  const { data: classes = [] } = useQuery({
    queryKey: ['classes'],
    queryFn: classesService.obtenirTous
  })

  const { data: matieres = [] } = useQuery({
    queryKey: ['matieres'],
    queryFn: matieresService.obtenirTous
  })

  const etudiants = utilisateurs.filter(u => u.role === 'STUDENT')

  // Mutation création
  const creationMutation = useMutation({
    mutationFn: inscriptionsService.creer,
    onSuccess: () => {
      queryClient.invalidateQueries(['inscriptions'])
      toast.success('Inscription créée avec succès')
      onFermer()
    },
    onError: () => {
      toast.error('Erreur lors de la création')
    }
  })

  const onSubmit = (data) => {
    // Conversion des IDs en nombres
    data.studentId = parseInt(data.studentId)
    data.classId = parseInt(data.classId)
    data.subjectId = parseInt(data.subjectId)
    
    creationMutation.mutate(data)
  }

  if (!ouvert) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75" onClick={onFermer} />

        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Nouvelle Inscription
            </h3>
            <button onClick={onFermer} className="text-gray-400 hover:text-gray-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Étudiant */}
            <div>
              <label className="label">Étudiant *</label>
              <select
                {...register('studentId', { required: 'Champ requis' })}
                className={`input-field ${errors.studentId ? 'input-error' : ''}`}
              >
                <option value="">Sélectionner un étudiant</option>
                {etudiants.map(etudiant => (
                  <option key={etudiant.id} value={etudiant.id}>
                    {etudiant.firstname} {etudiant.lastname} ({etudiant.studentIdNum})
                  </option>
                ))}
              </select>
              {errors.studentId && <p className="error-message">{errors.studentId.message}</p>}
            </div>

            {/* Classe */}
            <div>
              <label className="label">Classe *</label>
              <select
                {...register('classId', { required: 'Champ requis' })}
                className={`input-field ${errors.classId ? 'input-error' : ''}`}
              >
                <option value="">Sélectionner une classe</option>
                {classes.map(classe => (
                  <option key={classe.id} value={classe.id}>
                    {classe.name} - {classe.academicYear}
                  </option>
                ))}
              </select>
              {errors.classId && <p className="error-message">{errors.classId.message}</p>}
            </div>

            {/* Matière */}
            <div>
              <label className="label">Matière *</label>
              <select
                {...register('subjectId', { required: 'Champ requis' })}
                className={`input-field ${errors.subjectId ? 'input-error' : ''}`}
              >
                <option value="">Sélectionner une matière</option>
                {matieres.map(matiere => (
                  <option key={matiere.id} value={matiere.id}>
                    {matiere.name} ({matiere.subjectCode})
                  </option>
                ))}
              </select>
              {errors.subjectId && <p className="error-message">{errors.subjectId.message}</p>}
            </div>

            {/* Semestre */}
            <div>
              <label className="label">Semestre *</label>
              <select
                {...register('semester', { required: 'Champ requis' })}
                className={`input-field ${errors.semester ? 'input-error' : ''}`}
              >
                <option value="S1">Semestre 1</option>
                <option value="S2">Semestre 2</option>
              </select>
              {errors.semester && <p className="error-message">{errors.semester.message}</p>}
            </div>

            {/* Année académique */}
            <div>
              <label className="label">Année académique *</label>
              <input
                {...register('academicYear', { required: 'Champ requis' })}
                className={`input-field ${errors.academicYear ? 'input-error' : ''}`}
                placeholder="2024-2025"
              />
              {errors.academicYear && <p className="error-message">{errors.academicYear.message}</p>}
            </div>

            {/* Date d'inscription */}
            <div>
              <label className="label">Date d'inscription *</label>
              <input
                type="date"
                {...register('enrollmentDate', { required: 'Champ requis' })}
                className={`input-field ${errors.enrollmentDate ? 'input-error' : ''}`}
              />
              {errors.enrollmentDate && <p className="error-message">{errors.enrollmentDate.message}</p>}
            </div>

            {/* Boutons */}
            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={onFermer} className="btn-secondary">
                Annuler
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={creationMutation.isLoading}
              >
                {creationMutation.isLoading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ModalInscription

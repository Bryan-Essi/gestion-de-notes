import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import utilisateursService from '../../api/utilisateursService'
import matieresService from '../../api/matieresService'
import notesService from '../../api/notesService'
import authService from '../../api/authService'

/**
 * Page de saisie des notes (Enseignant)
 */
const SaisieNotes = () => {
  const queryClient = useQueryClient()
  const [etudiantSelectionne, setEtudiantSelectionne] = useState('')
  const [matiereSelectionnee, setMatiereSelectionnee] = useState('')
  
  // Récupération de l'utilisateur connecté
  const utilisateurConnecte = authService.getCurrentUser()

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  // Récupération des matières (DOIT être déclaré en premier)
  const { data: matieres = [] } = useQuery({
    queryKey: ['matieres'],
    queryFn: matieresService.obtenirTous
  })

  // Récupération des étudiants (filtrés par matière si sélectionnée)
  const { data: etudiants = [] } = useQuery({
    queryKey: ['etudiants-par-matiere', matiereSelectionnee],
    queryFn: () => {
      if (!matiereSelectionnee) {
        return utilisateursService.obtenirEtudiants()
      }
      const matiere = matieres.find(m => m.id === parseInt(matiereSelectionnee))
      return utilisateursService.obtenirEtudiantsParMatiere(matiere?.subjectCode || '')
    },
    enabled: !!matieres.length // Attendre que les matières soient chargées
  })

  // Récupération des notes de l'étudiant sélectionné
  const { data: notes = [], refetch: refetchNotes } = useQuery({
    queryKey: ['notes-etudiant', etudiantSelectionne],
    queryFn: () => {
      const etudiant = etudiants.find(e => e.id === parseInt(etudiantSelectionne))
      return notesService.obtenirParEtudiant(etudiant?.studentIdNum || '')
    },
    enabled: !!etudiantSelectionne
  })

  // Mutation ajout note
  const ajoutNoteMutation = useMutation({
    mutationFn: notesService.ajouter,
    onSuccess: () => {
      queryClient.invalidateQueries(['notes-etudiant'])
      toast.success('Note ajoutée avec succès')
      reset()
      refetchNotes()
    },
    onError: () => {
      toast.error('Erreur lors de l\'ajout de la note')
    }
  })

  const onSubmit = (data) => {
    const etudiant = etudiants.find(e => e.id === parseInt(etudiantSelectionne))
    const matiere = matieres.find(m => m.id === parseInt(matiereSelectionnee))

    if (!etudiant || !matiere) {
      toast.error('Veuillez sélectionner un étudiant et une matière')
      return
    }

    const noteData = {
      studentIdNum: etudiant.studentIdNum,
      subjectCode: matiere.subjectCode,
      value: parseFloat(data.value),
      comment: data.comment || '',
      date: data.date,
      recordedBy: utilisateurConnecte?.teacherIdNum || utilisateurConnecte?.username
    }

    ajoutNoteMutation.mutate(noteData)
  }

  return (
    <div>
      {/* En-tête */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Saisie des Notes</h1>
        <p className="text-gray-600 mt-1">Enregistrer les notes des étudiants</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulaire */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Nouvelle Note</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Sélection matière */}
            <div>
              <label className="label">Matière *</label>
              <select
                value={matiereSelectionnee}
                onChange={(e) => {
                  setMatiereSelectionnee(e.target.value)
                  setEtudiantSelectionne('') // Réinitialiser la sélection d'étudiant
                }}
                className="input-field"
                required
              >
                <option value="">Sélectionner une matière</option>
                {matieres.map(matiere => (
                  <option key={matiere.id} value={matiere.id}>
                    {matiere.name} ({matiere.subjectCode})
                  </option>
                ))}
              </select>
            </div>

            {/* Sélection étudiant */}
            <div>
              <label className="label">Étudiant *</label>
              <select
                value={etudiantSelectionne}
                onChange={(e) => setEtudiantSelectionne(e.target.value)}
                className="input-field"
                required
              >
                <option value="">Sélectionner un étudiant</option>
                {etudiants.map(etudiant => (
                  <option key={etudiant.id} value={etudiant.id}>
                    {etudiant.firstname} {etudiant.lastname} ({etudiant.studentIdNum})
                  </option>
                ))}
              </select>
            </div>

            {/* Note */}
            <div>
              <label className="label">Note (sur 20) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="20"
                {...register('value', { 
                  required: 'Champ requis',
                  min: { value: 0, message: 'Min 0' },
                  max: { value: 20, message: 'Max 20' }
                })}
                className={`input-field ${errors.value ? 'input-error' : ''}`}
              />
              {errors.value && <p className="error-message">{errors.value.message}</p>}
            </div>

            {/* Date */}
            <div>
              <label className="label">Date *</label>
              <input
                type="date"
                {...register('date', { required: 'Champ requis' })}
                className={`input-field ${errors.date ? 'input-error' : ''}`}
                defaultValue={new Date().toISOString().split('T')[0]}
              />
              {errors.date && <p className="error-message">{errors.date.message}</p>}
            </div>

            {/* Commentaire */}
            <div>
              <label className="label">Commentaire</label>
              <textarea
                {...register('comment')}
                className="input-field"
                rows="3"
                placeholder="Commentaire optionnel..."
              />
            </div>

            {/* Boutons */}
            <div className="flex space-x-3">
              <button 
                type="submit" 
                className="btn-primary flex-1"
                disabled={ajoutNoteMutation.isLoading}
              >
                {ajoutNoteMutation.isLoading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button 
                type="button" 
                onClick={() => reset()}
                className="btn-secondary"
              >
                Réinitialiser
              </button>
            </div>
          </form>
        </div>

        {/* Historique des notes */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Historique</h2>
          
          {!etudiantSelectionne ? (
            <p className="text-gray-500 text-center py-8">
              Sélectionnez un étudiant pour voir ses notes
            </p>
          ) : notes.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Aucune note enregistrée
            </p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notes.map(note => (
                <div key={note.id} className="p-3 bg-gray-50 rounded border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{note.subjectName}</p>
                      <p className="text-sm text-gray-600">{new Date(note.date).toLocaleDateString('fr-FR')}</p>
                      {note.comment && (
                        <p className="text-sm text-gray-500 mt-1">{note.comment}</p>
                      )}
                    </div>
                    <span className={`text-lg font-bold ${
                      note.value >= 16 ? 'text-green-600' :
                      note.value >= 12 ? 'text-blue-600' :
                      note.value >= 10 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {note.value.toFixed(2)}/20
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SaisieNotes

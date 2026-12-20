<?php
/**
 * Paroisse Headless Theme Functions
 * Administration WordPress structurée en français pour la Paroisse Jésus Miséricordieux d'Amadahomé
 */

function paroisse_get_frontend_url() {
    $env_url = getenv('PAROISSE_FRONTEND_URL');
    if (!empty($env_url)) {
        return rtrim($env_url, '/');
    }
    $opt_url = get_option('paroisse_frontend_url');
    if (!empty($opt_url)) {
        return rtrim($opt_url, '/');
    }
    return 'http://localhost';
}

add_action('after_setup_theme', function() {
    add_theme_support('post-thumbnails');
    add_theme_support('title-tag');
});

/**
 * 1. Types de contenus personnalisés (CPTs) avec libellés français, icônes Dashicons et ordre logique
 */
add_action('init', function() {
    // Actualités
    register_post_type('news', [
        'labels' => [
            'name' => 'Actualités',
            'singular_name' => 'Actualité',
            'menu_name' => 'Actualités',
            'all_items' => 'Toutes les actualités',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter une actualité',
            'edit_item' => 'Modifier l’actualité',
            'new_item' => 'Nouvelle actualité',
            'search_items' => 'Rechercher une actualité',
            'not_found' => 'Aucune actualité trouvée',
            'featured_image' => 'Image de l’actualité',
            'set_featured_image' => 'Choisir une image',
            'remove_featured_image' => 'Retirer l’image',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 5,
        'menu_icon' => 'dashicons-megaphone',
        'supports' => ['title', 'editor', 'thumbnail', 'excerpt'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'newsItem',
        'graphql_plural_name' => 'newsItems',
    ]);

    // Agenda / Événements
    register_post_type('events', [
        'labels' => [
            'name' => 'Agenda & Événements',
            'singular_name' => 'Événement',
            'menu_name' => 'Agenda',
            'all_items' => 'Tous les événements',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter un événement',
            'edit_item' => 'Modifier l’événement',
            'new_item' => 'Nouvel événement',
            'search_items' => 'Rechercher un événement',
            'not_found' => 'Aucun événement trouvé',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 6,
        'menu_icon' => 'dashicons-calendar-alt',
        'supports' => ['title', 'editor', 'thumbnail'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'event',
        'graphql_plural_name' => 'events',
    ]);

    // Horaires des Messes
    register_post_type('masses', [
        'labels' => [
            'name' => 'Horaires des Messes',
            'singular_name' => 'Horaire de messe',
            'menu_name' => 'Messes',
            'all_items' => 'Tous les horaires',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter un horaire de messe',
            'edit_item' => 'Modifier l’horaire',
            'not_found' => 'Aucun horaire trouvé',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 7,
        'menu_icon' => 'dashicons-clock',
        'supports' => ['title', 'page-attributes'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'mass',
        'graphql_plural_name' => 'masses',
    ]);

    // Prêtres & Équipe Presbytérale
    register_post_type('staff', [
        'labels' => [
            'name' => 'Prêtres & Équipe',
            'singular_name' => 'Prêtre / Membre',
            'menu_name' => 'Prêtres & Équipe',
            'all_items' => 'Toute l’équipe',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter un prêtre ou membre',
            'edit_item' => 'Modifier le profil',
            'not_found' => 'Aucun membre trouvé',
            'featured_image' => 'Photo du prêtre',
            'set_featured_image' => 'Ajouter une photo',
            'remove_featured_image' => 'Retirer la photo',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 8,
        'menu_icon' => 'dashicons-businessperson',
        'supports' => ['title', 'thumbnail', 'page-attributes'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'staffMember',
        'graphql_plural_name' => 'staffMembers',
    ]);

    // Communautés & Mouvements
    register_post_type('communities', [
        'labels' => [
            'name' => 'Communautés',
            'singular_name' => 'Communauté',
            'menu_name' => 'Communautés',
            'all_items' => 'Toutes les communautés',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter une communauté',
            'edit_item' => 'Modifier la communauté',
            'search_items' => 'Rechercher une communauté',
            'not_found' => 'Aucune communauté trouvée',
            'featured_image' => 'Photo / Logo de la communauté',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 9,
        'menu_icon' => 'dashicons-groups',
        'supports' => ['title', 'thumbnail', 'page-attributes'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'community',
        'graphql_plural_name' => 'communities',
    ]);

    // Chantier & Suivi des Dons
    register_post_type('construction_updates', [
        'labels' => [
            'name' => 'Chantier & Dons',
            'singular_name' => 'Suivi du chantier',
            'menu_name' => 'Chantier & Dons',
            'all_items' => 'Suivis du chantier',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter une mise à jour chantier',
            'edit_item' => 'Modifier le suivi chantier',
            'not_found' => 'Aucune mise à jour trouvée',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 10,
        'menu_icon' => 'dashicons-hammer',
        'supports' => ['title', 'editor', 'thumbnail'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'constructionUpdate',
        'graphql_plural_name' => 'constructionUpdates',
    ]);

    // Rapports Financiers
    register_post_type('financial_reports', [
        'labels' => [
            'name' => 'Rapports Financiers',
            'singular_name' => 'Rapport financier',
            'menu_name' => 'Rapports Financiers',
            'all_items' => 'Tous les rapports',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter un rapport financier',
            'edit_item' => 'Modifier le rapport',
            'not_found' => 'Aucun rapport trouvé',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 11,
        'menu_icon' => 'dashicons-chart-pie',
        'supports' => ['title'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'financialReport',
        'graphql_plural_name' => 'financialReports',
    ]);

    // Galerie Photos
    register_post_type('gallery_items', [
        'labels' => [
            'name' => 'Galerie Photos',
            'singular_name' => 'Photo',
            'menu_name' => 'Galerie Photos',
            'all_items' => 'Toutes les photos',
            'add_new' => 'Ajouter',
            'add_new_item' => 'Ajouter une photo',
            'edit_item' => 'Modifier la photo',
            'not_found' => 'Aucune photo trouvée',
            'featured_image' => 'Photo à afficher',
            'set_featured_image' => 'Choisir la photo',
            'remove_featured_image' => 'Retirer la photo',
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_position' => 12,
        'menu_icon' => 'dashicons-format-gallery',
        'supports' => ['title', 'thumbnail'],
        'show_in_graphql' => true,
        'graphql_single_name' => 'galleryItem',
        'graphql_plural_name' => 'galleryItems',
    ]);
});

/**
 * 2. Groupes de champs ACF (en français, clés GraphQL conservées à l'identique)
 */
if (function_exists('acf_add_local_field_group')) :

    // 1. Statistiques de la Collecte (Chantier)
    acf_add_local_field_group([
        'key' => 'group_construction_stats',
        'title' => 'Statistiques de la Collecte (FCFA)',
        'fields' => [
            [
                'key' => 'field_total_budget',
                'label' => 'Objectif total (FCFA)',
                'name' => 'total_budget',
                'type' => 'number',
                'placeholder' => '500000000',
                'instructions' => 'Montant total nécessaire pour la construction (sans espaces).',
                'show_in_graphql' => true,
            ],
            [
                'key' => 'field_amount_collected',
                'label' => 'Montant collecté (FCFA)',
                'name' => 'amount_collected',
                'type' => 'number',
                'placeholder' => '150000000',
                'instructions' => 'Total des dons déjà reçus.',
                'show_in_graphql' => true,
            ],
            [
                'key' => 'field_remaining_amount',
                'label' => 'Montant restant (FCFA)',
                'name' => 'remaining_amount',
                'type' => 'number',
                'placeholder' => '350000000',
                'show_in_graphql' => true,
            ],
            [
                'key' => 'field_progress_percentage',
                'label' => 'Avancement (%)',
                'name' => 'progress_percentage',
                'type' => 'number',
                'placeholder' => '30',
                'show_in_graphql' => true,
            ],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'construction_updates']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'constructionStats',
    ]);

    // 2. Étapes du Chantier
    $stage_choices = [
        'pending' => 'En attente',
        'in_progress' => 'En cours',
        'completed' => 'Terminé',
    ];
    acf_add_local_field_group([
        'key' => 'group_construction_stages',
        'title' => 'Étapes du Chantier',
        'fields' => [
            ['key' => 'field_foundation_status', 'label' => '1. Fondations & Sous-sol', 'name' => 'foundation_status', 'type' => 'select', 'choices' => $stage_choices, 'show_in_graphql' => true],
            ['key' => 'field_walls_status', 'label' => '2. Murs & Structure', 'name' => 'walls_status', 'type' => 'select', 'choices' => $stage_choices, 'show_in_graphql' => true],
            ['key' => 'field_roof_status', 'label' => '3. Charpente & Toiture', 'name' => 'roof_status', 'type' => 'select', 'choices' => $stage_choices, 'show_in_graphql' => true],
            ['key' => 'field_interior_status', 'label' => '4. Aménagements Intérieurs', 'name' => 'interior_status', 'type' => 'select', 'choices' => $stage_choices, 'show_in_graphql' => true],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'construction_updates']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'constructionDetails',
    ]);

    // 3. Horaires des Messes
    acf_add_local_field_group([
        'key' => 'group_mass_details',
        'title' => 'Horaires de Célébration',
        'fields' => [
            ['key' => 'field_mass_day', 'label' => 'Jour / Période', 'name' => 'mass_day', 'type' => 'text', 'placeholder' => 'ex: Dimanche', 'show_in_graphql' => true],
            ['key' => 'field_mass_morning', 'label' => 'Messes du Matin', 'name' => 'mass_morning', 'type' => 'text', 'placeholder' => 'ex: 07h00, 09h00', 'show_in_graphql' => true],
            ['key' => 'field_mass_evening', 'label' => 'Messes du Soir', 'name' => 'mass_evening', 'type' => 'text', 'placeholder' => 'ex: 18h30', 'show_in_graphql' => true],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'masses']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'massDetails',
    ]);

    // 4. Prêtres & Équipe
    acf_add_local_field_group([
        'key' => 'group_staff_details',
        'title' => 'Fonction dans la Paroisse',
        'fields' => [
            ['key' => 'field_staff_role', 'label' => 'Rôle / Titre', 'name' => 'staff_role', 'type' => 'text', 'placeholder' => 'ex: Curé de la Paroisse, 1er Vicaire, 2e Vicaire', 'show_in_graphql' => true],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'staff']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'staffDetails',
    ]);

    // 5. Galerie Photos
    acf_add_local_field_group([
        'key' => 'group_gallery_details',
        'title' => 'Classement de la Photo',
        'fields' => [
            [
                'key' => 'field_gallery_cat',
                'label' => 'Catégorie',
                'name' => 'gallery_category',
                'type' => 'select',
                'choices' => [
                    'construction' => 'Construction',
                    'evenements' => 'Événements',
                    'jeunesse' => 'Jeunesse',
                    'liturgie' => 'Liturgie',
                ],
                'show_in_graphql' => true,
            ],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'gallery_items']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'galleryDetails',
    ]);

    // 6. Agenda / Événements
    acf_add_local_field_group([
        'key' => 'group_event_details',
        'title' => 'Informations de l’Événement',
        'fields' => [
            ['key' => 'field_event_date', 'label' => 'Date affichée', 'name' => 'event_date', 'type' => 'text', 'placeholder' => 'ex: 19 MARS', 'show_in_graphql' => true],
            ['key' => 'field_event_time', 'label' => 'Horaire', 'name' => 'event_time', 'type' => 'text', 'placeholder' => 'ex: 06h30 & 18h30', 'show_in_graphql' => true],
            ['key' => 'field_event_location', 'label' => 'Lieu', 'name' => 'event_location', 'type' => 'text', 'placeholder' => 'ex: Paroisse d’Amadahomé', 'show_in_graphql' => true],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'events']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'eventDetails',
    ]);

    // 7. Rapports Financiers
    acf_add_local_field_group([
        'key' => 'group_financial_report_details',
        'title' => 'Détails du Rapport Financier',
        'fields' => [
            ['key' => 'field_report_period', 'label' => 'Période', 'name' => 'report_period', 'type' => 'text', 'placeholder' => 'ex: Trimestre 1 - 2026', 'show_in_graphql' => true],
            ['key' => 'field_report_summary', 'label' => 'Résumé', 'name' => 'report_summary', 'type' => 'textarea', 'rows' => 3, 'show_in_graphql' => true],
            ['key' => 'field_report_pdf_url', 'label' => 'Lien du document PDF (optionnel)', 'name' => 'report_pdf_url', 'type' => 'url', 'show_in_graphql' => true],
            ['key' => 'field_report_collected', 'label' => 'Montant Collecté (FCFA)', 'name' => 'report_collected', 'type' => 'number', 'show_in_graphql' => true],
            ['key' => 'field_report_spent', 'label' => 'Montant Dépensé (FCFA)', 'name' => 'report_spent', 'type' => 'number', 'show_in_graphql' => true],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'financial_reports']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'financialReportDetails',
    ]);

    // 8. Communautés
    acf_add_local_field_group([
        'key' => 'group_community_details',
        'title' => 'Informations de la Communauté',
        'fields' => [
            ['key' => 'field_community_leader', 'label' => 'Responsable', 'name' => 'community_leader', 'type' => 'text', 'placeholder' => 'ex: M. Koffi Mensah', 'show_in_graphql' => true],
            ['key' => 'field_community_phone', 'label' => 'Numéro de téléphone', 'name' => 'community_phone', 'type' => 'text', 'placeholder' => 'ex: +228 90 00 00 00', 'show_in_graphql' => true],
            ['key' => 'field_community_schedule', 'label' => 'Jour / Heure de rencontre (optionnel)', 'name' => 'community_schedule', 'type' => 'text', 'placeholder' => 'ex: Jeudi à 18h30', 'show_in_graphql' => true],
            ['key' => 'field_community_description', 'label' => 'Courte description (optionnel)', 'name' => 'community_description', 'type' => 'textarea', 'rows' => 3, 'show_in_graphql' => true],
        ],
        'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'communities']]],
        'show_in_graphql' => true,
        'graphql_field_name' => 'communityDetails',
    ]);

endif;

/**
 * 3. Nettoyer le menu latéral WordPress (masquer Articles, Pages et Commentaires inutilisés par le site)
 */
add_action('admin_menu', function() {
    remove_menu_page('edit.php');                   // Articles par défaut (remplacé par Actualités)
    remove_menu_page('edit.php?post_type=page');    // Pages par défaut (non utilisées en headless)
    remove_menu_page('edit-comments.php');          // Commentaires (non utilisés)
}, 99);

/**
 * 4. Colonnes personnalisées dans les tableaux d'administration pour une lecture claire
 */
// Communautés
add_filter('manage_communities_posts_columns', function() {
    return [
        'cb' => '<input type="checkbox" />',
        'title' => 'Communauté',
        'leader' => 'Responsable',
        'phone' => 'Téléphone',
        'schedule' => 'Rencontre',
    ];
});
add_action('manage_communities_posts_custom_column', function($column, $post_id) {
    if ($column === 'leader') {
        echo esc_html(get_post_meta($post_id, 'community_leader', true) ?: '—');
    } elseif ($column === 'phone') {
        echo esc_html(get_post_meta($post_id, 'community_phone', true) ?: '—');
    } elseif ($column === 'schedule') {
        echo esc_html(get_post_meta($post_id, 'community_schedule', true) ?: '—');
    }
}, 10, 2);

// Prêtres & Équipe
add_filter('manage_staff_posts_columns', function() {
    return [
        'cb' => '<input type="checkbox" />',
        'photo' => 'Photo',
        'title' => 'Nom',
        'role' => 'Fonction',
        'order' => 'Ordre',
    ];
});
add_action('manage_staff_posts_custom_column', function($column, $post_id) {
    if ($column === 'photo') {
        echo has_post_thumbnail($post_id)
            ? get_the_post_thumbnail($post_id, [40, 40], ['style' => 'border-radius:50%;object-fit:cover;'])
            : '<span class="dashicons dashicons-admin-users" style="font-size:28px;color:#999;"></span>';
    } elseif ($column === 'role') {
        echo '<strong>' . esc_html(get_post_meta($post_id, 'staff_role', true) ?: '—') . '</strong>';
    } elseif ($column === 'order') {
        echo (int) get_post_field('menu_order', $post_id);
    }
}, 10, 2);

// Horaires des Messes
add_filter('manage_masses_posts_columns', function() {
    return [
        'cb' => '<input type="checkbox" />',
        'title' => 'Jour / Période',
        'morning' => 'Matin',
        'evening' => 'Soir',
    ];
});
add_action('manage_masses_posts_custom_column', function($column, $post_id) {
    if ($column === 'morning') {
        echo esc_html(get_post_meta($post_id, 'mass_morning', true) ?: '—');
    } elseif ($column === 'evening') {
        echo esc_html(get_post_meta($post_id, 'mass_evening', true) ?: '—');
    }
}, 10, 2);

// Agenda / Événements
add_filter('manage_events_posts_columns', function() {
    return [
        'cb' => '<input type="checkbox" />',
        'title' => 'Événement',
        'event_date' => 'Date',
        'event_time' => 'Horaire',
        'event_location' => 'Lieu',
    ];
});
add_action('manage_events_posts_custom_column', function($column, $post_id) {
    if ($column === 'event_date') {
        echo esc_html(get_post_meta($post_id, 'event_date', true) ?: get_the_date('d/m/Y', $post_id));
    } elseif ($column === 'event_time') {
        echo esc_html(get_post_meta($post_id, 'event_time', true) ?: '—');
    } elseif ($column === 'event_location') {
        echo esc_html(get_post_meta($post_id, 'event_location', true) ?: '—');
    }
}, 10, 2);

// Chantier & Dons
add_filter('manage_construction_updates_posts_columns', function() {
    return [
        'cb' => '<input type="checkbox" />',
        'title' => 'Suivi',
        'collected' => 'Collecté (FCFA)',
        'budget' => 'Objectif (FCFA)',
        'date' => 'Date',
    ];
});
add_action('manage_construction_updates_posts_custom_column', function($column, $post_id) {
    if ($column === 'collected') {
        $val = get_post_meta($post_id, 'amount_collected', true);
        echo $val !== '' ? esc_html(number_format((float) $val, 0, ',', ' ')) . ' FCFA' : '—';
    } elseif ($column === 'budget') {
        $val = get_post_meta($post_id, 'total_budget', true);
        echo $val !== '' ? esc_html(number_format((float) $val, 0, ',', ' ')) . ' FCFA' : '—';
    }
}, 10, 2);

// Galerie Photos
add_filter('manage_gallery_items_posts_columns', function() {
    return [
        'cb' => '<input type="checkbox" />',
        'thumb' => 'Aperçu',
        'title' => 'Titre',
        'category' => 'Catégorie',
        'date' => 'Date',
    ];
});
add_action('manage_gallery_items_posts_custom_column', function($column, $post_id) {
    if ($column === 'thumb') {
        echo has_post_thumbnail($post_id)
            ? get_the_post_thumbnail($post_id, [60, 40], ['style' => 'border-radius:6px;object-fit:cover;'])
            : '—';
    } elseif ($column === 'category') {
        $labels = [
            'construction' => 'Construction',
            'evenements' => 'Événements',
            'jeunesse' => 'Jeunesse',
            'liturgie' => 'Liturgie',
        ];
        $val = get_post_meta($post_id, 'gallery_category', true);
        echo esc_html($labels[$val] ?? ($val ?: '—'));
    }
}, 10, 2);

/**
 * 5. Tableau de bord simplifié + Raccourcis Paroisse
 */
add_action('wp_dashboard_setup', function() {
    remove_meta_box('dashboard_quick_press', 'dashboard', 'side');
    remove_meta_box('dashboard_primary', 'dashboard', 'side');
    remove_meta_box('dashboard_activity', 'dashboard', 'normal');

    wp_add_dashboard_widget(
        'paroisse_shortcuts_widget',
        'Paroisse Jésus Miséricordieux — Gestion Rapide',
        function() {
            echo '<p style="margin-bottom:14px;">Bienvenue dans l’espace d’administration du site paroissial. Cliquez sur un raccourci ci-dessous :</p>';
            echo '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">';
            $links = [
                ['url' => admin_url('post-new.php?post_type=news'), 'icon' => 'dashicons-megaphone', 'label' => 'Nouvelle actualité'],
                ['url' => admin_url('post-new.php?post_type=events'), 'icon' => 'dashicons-calendar-alt', 'label' => 'Nouvel événement'],
                ['url' => admin_url('edit.php?post_type=masses'), 'icon' => 'dashicons-clock', 'label' => 'Horaires des messes'],
                ['url' => admin_url('edit.php?post_type=staff'), 'icon' => 'dashicons-businessperson', 'label' => 'Prêtres & Équipe'],
                ['url' => admin_url('edit.php?post_type=communities'), 'icon' => 'dashicons-groups', 'label' => 'Communautés'],
                ['url' => admin_url('edit.php?post_type=construction_updates'), 'icon' => 'dashicons-hammer', 'label' => 'Chantier & Dons'],
                ['url' => admin_url('edit.php?post_type=gallery_items'), 'icon' => 'dashicons-format-gallery', 'label' => 'Galerie Photos'],
                ['url' => paroisse_get_frontend_url(), 'icon' => 'dashicons-external', 'label' => 'Voir le site public', 'external' => true],
            ];
            foreach ($links as $item) {
                $target = !empty($item['external']) ? ' target="_blank" rel="noopener"' : '';
                echo '<a href="' . esc_url($item['url']) . '"' . $target . ' class="button button-secondary" style="display:flex;align-items:center;gap:8px;padding:8px 12px;height:auto;">';
                echo '<span class="dashicons ' . esc_attr($item['icon']) . '" style="color:#8B0000;"></span>';
                echo '<span>' . esc_html($item['label']) . '</span>';
                echo '</a>';
            }
            echo '</div>';
        }
    );
});

/**
 * 6. Lien direct vers le site public dans la barre supérieure WordPress
 */
add_action('admin_bar_menu', function($wp_admin_bar) {
    $wp_admin_bar->add_node([
        'id' => 'paroisse-view-frontend',
        'title' => '<span class="ab-icon dashicons dashicons-admin-site-alt3"></span> Voir le site paroissial',
        'href' => paroisse_get_frontend_url(),
        'meta' => ['target' => '_blank'],
    ]);
}, 100);

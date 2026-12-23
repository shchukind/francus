const items = [
['Les élèves [] entrés dans la classe et [] pris leurs places.', ['sont','ont']],
['Gilles [] mis sa plus belle chemise et sa plus belle cravate et [] allé au théâtre.', ['a','est']],
['« J’ai des invités ce soir », [] dit Françoise.', ['a']],
['Elle [] allée ouvrir la porte au facteur.', ['est']],
['Cette fois-ci, il [] choisi un restaurant chinois.', ['a']],
['[]-vous compris en gros le poème ? [] demandé le professeur.', ['Avez','a']],
['Le professeur [] pris dans la bibliothèque un vieux livre et il [] lu un poème de Ronsard.', ['a','a']],
['Georges Perec [] écrit le roman <em>La disparition</em> avec les mots sans « e ».', ['a']],
['Amélie [] dit bonne nuit à tout le monde et elle [] sortie dans la rue.', ['a','est']],
['Ma copine est souffrante : elle [] tombée du vélo et maintenant elle a la jambe droite cassée. Je [] allée la voir ce matin.', ['est','suis']],
['Elle [] venue passer quinze jours dans notre maison de campagne.', ['est']],
['Katia, tu [] allée voir ce spectacle ? — Non, je n’[] pas pu, hier j’[] eu beaucoup de travail.', ['es','ai','ai']],
['Annette, qu’est-ce que tu [] fait hier ? — Oh ! beaucoup de choses ! Hier, j’[] rangé l’appartement, j’[] visité une exposition, j’[] acheté un cadeau pour mon fils, j’[] fait les courses, j’[] préparé le déjeuner et j’[] écrit une lettre à mon amie Bernadette.', ['as','ai','ai','ai','ai','ai','ai']],
['Ce matin nous [] arrivés chez Gilles. Nous [] voulu voir son dernier tableau.', ['sommes','avons']],
['« Hier soir, je [] allé chez Monsieur Dupin », [] dit Gilles. M. Dupin m’[] proposé un contrat.', ['suis','a','a']],
['Nastia [] appris le français pour lire Balzac et Stendhal dans le texte.', ['a']],
['Cette vieille dame est distraite, elle [] oublié ses bagages à la gare.', ['a']],
['Vous [] arrivée à Cannes pour la première fois, Amélie ?', ['êtes']],
['Nous [] déjeuné à l’hôtel. Nous [] repartis tout de suite après le déjeuner et nous [] fait une promenade à Montmartre. Et à 17 heures nous [] revenus à l’hôtel.', ['avons','sommes','avons','sommes']],
['Aujourd’hui il fait beau, mais hier il [] plu et il [] fait froid.', ['a','a']],
['Sa grand-mère [] morte l’année dernière ? — Non, tu [] confondu, c’est son grand-père qui [] mort l’année dernière.', ['est','as','est']],
['Elle [] pleuré et ses yeux [] devenus tout rouges.', ['a','sont']],
['Vous [] été en France ? — Oui, en août nous [] été à Cannes. Nous y [] restés pendant deux semaines.', ['avez','avons','sommes']]
];
const gap = (answer,n,i) => '<button class="gap" type="button" aria-label="Открыть ответ в пункте '+n+', пропуск '+(i+1)+'" aria-pressed="false">'+answer+'</button>';
document.querySelector('#exercises').innerHTML='<article class="exercise" id="exercise-4"><div class="exercise-head"><div class="number">4.</div><div class="exercise-heading"><h2>Вставьте вспомогательный глагол <em>avoir</em> или <em>être</em>.</h2><a class="source-reference" href="passe-compose-1000-original.html">Исходное задание</a></div></div><div class="exercise-body"><ol class="items">'+items.map(([text,answers],n)=>{let i=0;const rendered=text.replace(/\[\]/g,()=>gap(answers[i],n+1,i++));if(i!==answers.length)throw new Error('Неверное число пропусков в пункте '+(n+1));return '<li lang="fr">'+rendered+'</li>';}).join('')+'</ol></div></article>';
document.querySelector('#exercise-nav').innerHTML='<a href="#exercise-4"><span>04</span><span>Avoir ou être · 23 пункта</span></a>';
const buttons=[...document.querySelectorAll('.gap')];
function setShown(button,shown){button.classList.toggle('shown',shown);button.setAttribute('aria-pressed',String(shown));}
function updateProgress(){document.querySelector('#progress').textContent=buttons.filter(b=>b.classList.contains('shown')).length+' из '+buttons.length+' ответов';}
document.querySelector('#exercises').addEventListener('click',event=>{const button=event.target.closest('.gap');if(button){setShown(button,!button.classList.contains('shown'));updateProgress();}});
document.querySelector('#toggle-all').addEventListener('click',event=>{const show=event.currentTarget.textContent.includes('Показать');buttons.forEach(b=>setShown(b,show));event.currentTarget.textContent=show?'Скрыть все ответы':'Показать все ответы';updateProgress();});
const menu=document.querySelector('.sidebar'),menuToggle=document.querySelector('#menu-toggle');
menuToggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
document.querySelector('#exercise-nav a').addEventListener('click',()=>{menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');});
updateProgress();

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
const agreementItems = [
['Annette, tu as (fait) [] les courses ? — Pas encore, mais j’ai (rangé) [] l’atelier de mon mari.', ['fait','rangé']],
['Patrick est (allé) [] à Grasse. Katia y est (allé) [] une semaine plus tard.', ['allé','allée']],
['J’ai (écrit) [] une lettre à mon copain, mais Victor, lui, n’a pas (répondu) [].', ['écrit','répondu']],
['Stéphanie a (critiqué) [] sa sœur, Amélie a (pleuré) [].', ['critiqué','pleuré']],
['Elles ont (pris) [] le métro pour aller au centre-ville.', ['pris']],
['Tu as (lu) [] <em>Les trois mousquetaires</em>, Marie ? Tu as (vu) [] le film tourné d’après ce livre ?', ['lu','vu']],
['Les enfants, qu’est-ce qu’ils ont (fait) [] ? Ils sont (resté) [] à la maison, ils ont (regardé) [] la télé ? — Pas du tout ! Ils sont (allé) [] au Bois de Boulogne, ils ont (joué) [] avec leur chien, ils sont (rentré) [] il y a dix minutes.', ['fait','restés','regardé','allés','joué','rentrés']],
['Les touristes sont (parti) [] à Versailles, mais Madame Fontana est (resté) [], elle est (tombé) [] malade.', ['partis','restée','tombée']],
['Qu’est-ce que tu as (acheté) [], Jeanne ? — J’ai (acheté) [] une veste pour toi.', ['acheté','acheté']],
['C’est vous, madame, qui êtes (descendu) [] à l’hôtel Ritz ? — Non, ce sont mes amis qui sont (descendu) [].', ['descendue','descendus']]
];
const gap = (answer,n,i,exercise=4) => '<button class="gap" type="button" aria-label="Открыть ответ: упражнение '+exercise+', пункт '+n+', пропуск '+(i+1)+'" aria-pressed="false">'+answer+'</button>';
document.querySelector('#exercises').innerHTML='<article class="exercise" id="exercise-4"><div class="exercise-head"><div class="number">4.</div><div class="exercise-heading"><h2>Вставьте вспомогательный глагол <em>avoir</em> или <em>être</em>.</h2><a class="source-reference" href="passe-compose-1000-original.html">Исходное задание</a></div></div><div class="exercise-body"><ol class="items">'+items.map(([text,answers],n)=>{let i=0;const rendered=text.replace(/\[\]/g,()=>gap(answers[i],n+1,i++));if(i!==answers.length)throw new Error('Неверное число пропусков в пункте '+(n+1));return '<li lang="fr">'+rendered+'</li>';}).join('')+'</ol></div></article>';
document.querySelector('#exercises').insertAdjacentHTML('beforeend','<article class="exercise" id="exercise-5"><div class="exercise-head"><div class="number">5.</div><div class="exercise-heading"><h2>Согласуйте <em>participe passé</em>, если это необходимо.</h2><a class="source-reference" href="passe-compose-1000-original.html">Исходное задание</a></div></div><div class="exercise-body"><p class="hint">В скобках — форма из учебника. Нажмите на пропуск, чтобы увидеть полную правильную форму.</p><ol class="items">'+agreementItems.map(([text,answers],n)=>{let i=0;const rendered=text.replace(/\[\]/g,()=>gap(answers[i],n+1,i++,5));if(i!==answers.length)throw new Error('Неверное число пропусков в упражнении 5, пункт '+(n+1));return '<li lang="fr">'+rendered+'</li>';}).join('')+'</ol></div></article>');
document.querySelector('#exercise-nav').innerHTML='<a href="#exercise-4"><span>04</span><span>Avoir ou être · 23 пункта</span></a><a href="#exercise-5"><span>05</span><span>Accord · 10 пунктов</span></a>';
const buttons=[...document.querySelectorAll('.gap')];
function setShown(button,shown){button.classList.toggle('shown',shown);button.setAttribute('aria-pressed',String(shown));}
function updateProgress(){document.querySelector('#progress').textContent=buttons.filter(b=>b.classList.contains('shown')).length+' из '+buttons.length+' ответов';}
document.querySelector('#exercises').addEventListener('click',event=>{const button=event.target.closest('.gap');if(button){setShown(button,!button.classList.contains('shown'));updateProgress();}});
document.querySelector('#toggle-all').addEventListener('click',event=>{const show=event.currentTarget.textContent.includes('Показать');buttons.forEach(b=>setShown(b,show));event.currentTarget.textContent=show?'Скрыть все ответы':'Показать все ответы';updateProgress();});
const menu=document.querySelector('.sidebar'),menuToggle=document.querySelector('#menu-toggle');
menuToggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('#exercise-nav a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
updateProgress();
